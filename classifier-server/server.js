const fs = require('fs');
const path = require('path');
const express = require('express');
const dotenv = require('dotenv');
const OpenAI = require('openai');

dotenv.config();

const PORT = Number(process.env.PORT || 8787);
const HOST = '127.0.0.1';
const MODEL = process.env.MODEL || 'gpt-4.1-mini';
const CACHE_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const CACHE_FILE = path.join(__dirname, 'cache.json');

const FALLBACK_RESULT = { categoryPath: '기타/검토필요', confidence: 0, reason: 'fallback' };

const ALLOWED_PATHS = [
  'AI/범용 AI',
  'AI/이미지 생성 AI',
  'AI/에이전트 자동화',
  'UIUX/UI 목업',
  'UIUX/디자인 시스템',
  'UIUX/브랜드 레퍼런스',
  'UIUX/UX 리서치',
  'UIUX/디자인 소스',
  'UIUX/디자인 레퍼런스',
  'UIUX/스톡 에셋',
  'UIUX/폰트',
  '개발/프론트',
  '개발/백엔드',
  '개발/문서',
  '개발/깃 레포',
  '통계/국가통계',
  '통계/글로벌 통계',
  '통계/대시보드',
  '인프라/AWS',
  '인프라/클라우드 DevOps',
  '인프라/모니터링',
  '강의/온라인 강의',
  '강의/튜토리얼',
  '강의/코딩연습',
  '강의/정리노트',
  '기타/검토필요'
];

const SHARED_TOKEN = process.env.LOCAL_SHARED_TOKEN || '';
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || '';

const openai = OPENAI_API_KEY ? new OpenAI({ apiKey: OPENAI_API_KEY }) : null;

function loadCache() {
  try {
    if (!fs.existsSync(CACHE_FILE)) {
      return {};
    }
    const raw = fs.readFileSync(CACHE_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch (error) {
    console.error('Failed to read cache:', error.message);
    return {};
  }
}

function saveCache(cache) {
  try {
    fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 2), 'utf8');
  } catch (error) {
    console.error('Failed to write cache:', error.message);
  }
}

function isAllowedPath(categoryPath) {
  return ALLOWED_PATHS.includes(categoryPath) && categoryPath.split('/').length === 2;
}

function normalizeResult(raw) {
  const categoryPath = typeof raw?.categoryPath === 'string' ? raw.categoryPath : '';
  const parsedConfidence = Number(raw?.confidence);
  const confidence = Number.isFinite(parsedConfidence)
    ? Math.min(1, Math.max(0, parsedConfidence))
    : 0;
  const reason = typeof raw?.reason === 'string' ? raw.reason : '';
  const matchedSignals = Array.isArray(raw?.matchedSignals)
    ? raw.matchedSignals.filter((x) => typeof x === 'string').slice(0, 10)
    : [];

  if (!isAllowedPath(categoryPath)) {
    return { categoryPath: '기타/검토필요', confidence: 0, reason: 'invalid-category-path', matchedSignals };
  }

  if (confidence < 0.6) {
    return { categoryPath: '기타/검토필요', confidence, reason: reason || 'low-confidence', matchedSignals };
  }

  return { categoryPath, confidence, reason: reason || 'classified', matchedSignals };
}

function stripHtml(input) {
  return String(input || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTag(html, regex) {
  const match = html.match(regex);
  return match && match[1] ? stripHtml(match[1]) : '';
}

async function fetchPageMetadata(targetUrl) {
  try {
    const parsed = new URL(targetUrl);
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      return null;
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);
    const response = await fetch(targetUrl, {
      method: 'GET',
      redirect: 'follow',
      headers: {
        'User-Agent': 'BookmarkClassifier/1.0',
        Accept: 'text/html,application/xhtml+xml'
      },
      signal: controller.signal
    });
    clearTimeout(timeout);

    const contentType = String(response.headers.get('content-type') || '').toLowerCase();
    if (!contentType.includes('text/html')) {
      return null;
    }

    const html = (await response.text()).slice(0, 200000);
    const title = extractTag(html, /<title[^>]*>([\s\S]*?)<\/title>/i);
    const ogSiteName = extractTag(html, /<meta[^>]+property=["']og:site_name["'][^>]+content=["']([^"']+)["'][^>]*>/i);
    const description = extractTag(html, /<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["'][^>]*>/i);

    return {
      title: title.slice(0, 300),
      ogSiteName: ogSiteName.slice(0, 200),
      description: description.slice(0, 500)
    };
  } catch (_error) {
    return null;
  }
}

async function classifyWithLLM({ url, title, metadata, localHints }) {
  if (!openai) {
    return { ...FALLBACK_RESULT, reason: 'openai-not-configured' };
  }

  const systemPrompt = [
    '당신은 북마크 분류기입니다.',
    '반드시 JSON 객체만 반환하세요.',
    '스키마: {"categoryPath":"<allowed path>","confidence":0~1 숫자,"reason":"짧은 근거","matchedSignals":["근거1","근거2"]}',
    'categoryPath는 아래 목록 중 하나여야 합니다.',
    ...ALLOWED_PATHS.map((item) => `- ${item}`),
    '명확한 도메인/제목 키워드가 보이면 confidence를 0.75 이상으로 설정하세요.',
    '정말 불확실한 경우에만 confidence를 0.59 이하로 설정하세요.',
    '애매하면 categoryPath는 가장 가까운 값으로 선택하세요.'
  ].join('\n');

  const userPrompt = JSON.stringify({ url, title, metadata, localHints }, null, 2);

  const completion = await openai.chat.completions.create({
    model: MODEL,
    response_format: { type: 'json_object' },
    temperature: 0,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt }
    ]
  });

  const content = completion.choices?.[0]?.message?.content;
  if (!content || typeof content !== 'string') {
    return { ...FALLBACK_RESULT, reason: 'empty-llm-response' };
  }

  try {
    const parsed = JSON.parse(content);
    return normalizeResult(parsed);
  } catch (_error) {
    return { ...FALLBACK_RESULT, reason: 'invalid-json-response' };
  }
}

const app = express();
app.use(express.json({ limit: '100kb' }));

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.use((req, res, next) => {
  if (!SHARED_TOKEN) {
    return res.status(500).json({ error: 'LOCAL_SHARED_TOKEN is not configured' });
  }
  const token = req.header('X-LOCAL-AUTH');
  if (token !== SHARED_TOKEN) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  return next();
});

app.post('/classify', async (req, res) => {
  try {
    const url = typeof req.body?.url === 'string' ? req.body.url.trim() : '';
    const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
    const localHints = req.body?.localHints && typeof req.body.localHints === 'object' ? req.body.localHints : null;

    if (!url) {
      return res.status(400).json({ error: 'url is required' });
    }

    const cache = loadCache();
    const now = Date.now();
    const entry = cache[url];

    if (entry && typeof entry === 'object' && Number(entry.expiresAt) > now) {
      const normalized = normalizeResult(entry.result);
      if (normalized.reason !== 'invalid-category-path') {
        return res.json({ ...normalized, source: 'cache', metadata: entry.metadata || null });
      }
    }

    const metadata = await fetchPageMetadata(url);
    const result = await classifyWithLLM({ url, title, metadata, localHints });
    cache[url] = {
      expiresAt: now + CACHE_TTL_MS,
      result,
      metadata
    };
    saveCache(cache);

    return res.json({ ...result, source: 'llm', metadata });
  } catch (error) {
    console.error('Classification error:', error.message);
    return res.json({ ...FALLBACK_RESULT, reason: 'route-error' });
  }
});

app.post('/cache/clear', (_req, res) => {
  try {
    saveCache({});
    return res.json({ ok: true });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

app.listen(PORT, HOST, () => {
  console.log(`Classifier server listening on http://${HOST}:${PORT}`);
});
