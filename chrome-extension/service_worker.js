const ALARM_NAME = 'bookmark-organizer-alarm';
const RUN_INTERVAL_MIN = 360;
const MAX_ITEMS_PER_RUN = 200;
const LOCK_STALE_MS = 10 * 60 * 1000;
const DEFAULT_RUN_SCOPE = 'inbox-only';
const RUN_SCOPE_ALL = 'all-except-excluded';
const RUN_SCOPE_REVIEW = 'review-only';
const RUN_SCOPE_MIGRATE = 'migrate-legacy';

const INBOX_FOLDER_NAME = '📥 인박스';
const REVIEW_PATH = '기타/검토필요';
const SERVER_URL = 'http://127.0.0.1:8787/classify';
const LOCAL_STRONG_SCORE_THRESHOLD = 3;
const LOCAL_SCORE_GAP_THRESHOLD = 1;

const TOP_LEVEL = ['AI', 'UIUX', '개발', '통계', '인프라', '강의', '기타'];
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

const DOMAIN_RULES = {
  'github.com': '개발/깃 레포',
  'gitlab.com': '개발/깃 레포',
  'bitbucket.org': '개발/깃 레포',
  'developer.mozilla.org': '개발/문서',
  'developer.chrome.com': '개발/문서',
  'react.dev': '개발/프론트',
  'nextjs.org': '개발/프론트',
  'vuejs.org': '개발/프론트',
  'nodejs.org': '개발/백엔드',
  'aws.amazon.com': '인프라/AWS',
  'kubernetes.io': '인프라/클라우드 DevOps',
  'terraform.io': '인프라/클라우드 DevOps',
  'grafana.com': '인프라/모니터링',
  'kosis.kr': '통계/국가통계',
  'data.go.kr': '통계/국가통계',
  'worldbank.org': '통계/글로벌 통계',
  'oecd.org': '통계/글로벌 통계',
  'unsplash.com': 'UIUX/스톡 에셋',
  'pexels.com': 'UIUX/스톡 에셋',
  'dribbble.com': 'UIUX/디자인 레퍼런스',
  'behance.net': 'UIUX/디자인 레퍼런스',
  'figma.com': 'UIUX/UI 목업',
  'ant.design': 'UIUX/디자인 시스템',
  'mui.com': 'UIUX/디자인 시스템',
  'svgrepo.com': 'UIUX/디자인 소스',
  'flaticon.com': 'UIUX/디자인 소스',
  'thenounproject.com': 'UIUX/디자인 소스',
  'icons8.com': 'UIUX/디자인 소스',
  'fontawesome.com': 'UIUX/디자인 소스',
  'heroicons.com': 'UIUX/디자인 소스',
  'iconify.design': 'UIUX/디자인 소스',
  'material.io': 'UIUX/디자인 시스템',
  'm3.material.io': 'UIUX/디자인 시스템',
  'component.gallery': 'UIUX/디자인 시스템',
  'flowbase.co': 'UIUX/디자인 시스템',
  'getbootstrap.com': 'UIUX/디자인 시스템',
  'tailwindcss.com': 'UIUX/디자인 시스템',
  'shoelace.style': 'UIUX/디자인 시스템',
  'logobook.com': 'UIUX/브랜드 레퍼런스',
  'logggos.club': 'UIUX/브랜드 레퍼런스',
  'brandarchive.xyz': 'UIUX/브랜드 레퍼런스',
  'rebrand.gallery': 'UIUX/브랜드 레퍼런스',
  'logosystem.co': 'UIUX/브랜드 레퍼런스',
  'visualtap.design': 'UIUX/디자인 시스템',
  'humaaans.com': 'UIUX/디자인 소스',
  'schemecolor.com': 'UIUX/디자인 시스템',
  'superdesign.dev': 'UIUX/UI 목업',
  'cosmos.so': 'UIUX/디자인 레퍼런스',
  'shopify.com': 'UIUX/스톡 에셋',
  'freestocks.org': 'UIUX/스톡 에셋',
  'nextra.site': '개발/프론트',
  'atomizedesign.com': 'UIUX/디자인 시스템',
  'design.gidp.kr': '강의/튜토리얼',
  'threads.com': 'UIUX/디자인 레퍼런스',
  'craftwork.design': 'UIUX/디자인 레퍼런스',
  'saaspo.com': 'UIUX/디자인 레퍼런스',
  'navbar.gallery': 'UIUX/디자인 레퍼런스',
  'cta.gallery': 'UIUX/디자인 레퍼런스',
  'siteinspire.com': 'UIUX/디자인 레퍼런스',
  'bentogrids.com': 'UIUX/디자인 레퍼런스',
  'ogimage.gallery': 'UIUX/디자인 레퍼런스',
  'dark.design': 'UIUX/디자인 레퍼런스',
  'a-fresh.website': 'UIUX/디자인 레퍼런스',
  'supahero.io': 'UIUX/디자인 레퍼런스',
  'awwwards.com': 'UIUX/디자인 레퍼런스',
  'curations.supply': 'UIUX/디자인 레퍼런스',
  'evilcharts.com': '통계/대시보드',
  'ultima.storytale.io': 'UIUX/디자인 소스',
  'handyarrows.com': 'UIUX/디자인 소스',
  'thiings.co': 'UIUX/디자인 소스',
  'shadergradient.co': 'UIUX/디자인 소스',
  'coolshap.es': 'UIUX/디자인 소스',
  'darkmodedesign.com': 'UIUX/디자인 레퍼런스',
  'codesandbox.io': '개발/프론트',
  'fonts.google.com': 'UIUX/폰트',
  'colorhunt.co': 'UIUX/디자인 시스템',
  'brandcolors.net': 'UIUX/디자인 시스템',
  'motionarray.com': 'UIUX/디자인 레퍼런스',
  'rive.app': 'UIUX/디자인 레퍼런스',
  'animista.net': '개발/프론트',
  'kaggle.com': '통계/글로벌 통계',
  'archive.ics.uci.edu': '통계/글로벌 통계',
  'census.gov': '통계/글로벌 통계',
  'usa.gov': '통계/글로벌 통계',
  'index.go.kr': '통계/국가통계',
  'sgis.kostat.go.kr': '통계/국가통계',
  'kostat.go.kr': '통계/국가통계',
  'acmicpc.net': '강의/코딩연습',
  'school.programmers.co.kr': '강의/코딩연습',
  'notebooklm.google.com': 'AI/범용 AI',
  'leonardocolor.io': 'UIUX/디자인 시스템',
  'frontend-hero.com': '개발/프론트',
  'landingfolio.com': 'UIUX/디자인 레퍼런스',
  'shapefest.com': 'UIUX/디자인 소스',
  'designus.design': 'UIUX/디자인 레퍼런스',
  'graphicpear.com': 'UIUX/스톡 에셋',
  'design.co.kr': 'UIUX/디자인 레퍼런스',
  'dbcut.com': 'UIUX/디자인 레퍼런스',
  'colab.research.google.com': '개발/백엔드',
  'html-css-js.com': '개발/프론트',
  'weniv.co.kr': '강의/코딩연습',
  'sql.weniv.co.kr': '강의/코딩연습',
  'flutterflow.io': 'UIUX/UI 목업',
  'dasl.datadescription.com': '통계/글로벌 통계',
  'ksdc.re.kr': '통계/국가통계',
  'shodor.org': '강의/튜토리얼',
  'estat.me': '통계/대시보드',
  'physionet.org': '통계/글로벌 통계',
  'style-safari.com': 'UIUX/디자인 레퍼런스',
  'stylesafari.xyz': 'UIUX/디자인 레퍼런스',
  'magicpath.ai': 'AI/에이전트 자동화',
  'oveners.com': 'UIUX/디자인 소스',
  'adocs.co': '개발/문서',
  'developers.google.com': '개발/문서',
  'tistory.com': '강의/튜토리얼',
  'blog.naver.com': '강의/튜토리얼',
  'brunch.co.kr': '강의/튜토리얼',
  'contenta.co': '강의/튜토리얼',
  'slashpage.com': '개발/문서',
  'openai.com': 'AI/범용 AI',
  'chatgpt.com': 'AI/범용 AI',
  'anthropic.com': 'AI/범용 AI',
  'gemini.google.com': 'AI/범용 AI',
  'claude.ai': 'AI/범용 AI',
  'perplexity.ai': 'AI/범용 AI',
  'midjourney.com': 'AI/이미지 생성 AI',
  'stability.ai': 'AI/이미지 생성 AI',
  'inflearn.com': '강의/온라인 강의',
  'coursera.org': '강의/온라인 강의',
  'edx.org': '강의/온라인 강의',
  'wikidocs.net': '강의/튜토리얼'
};

const KEYWORD_RULES = [
  {
    patterns: ['100 days', 'kata', 'practice', 'problem', 'leetcode', 'boj', '백준'],
    path: '강의/코딩연습'
  },
  {
    patterns: ['요약', '정리', '노트', 'cheatsheet', '치트시트'],
    path: '강의/정리노트'
  },
  {
    patterns: ['design system', 'component library', 'ui kit', '컴포넌트', '스토리북', 'storybook'],
    path: 'UIUX/디자인 시스템'
  },
  {
    patterns: ['logo', 'logobook', 'logggos', 'brand identity', '브랜드 아이덴티티', 'wordmark', 'symbol mark', 'rebrand'],
    path: 'UIUX/브랜드 레퍼런스'
  },
  {
    patterns: ['stock photos', 'royalty-free images', 'free stock', 'illustration library', 'handy arrows', 'shader gradient', 'coolshapes'],
    path: 'UIUX/디자인 소스'
  },
  {
    patterns: ['web design inspiration', 'inspiration', 'gallery', 'showcase', 'hero section', 'navbar', 'cta', 'bento grids', 'siteinspire', 'awwwards'],
    path: 'UIUX/디자인 레퍼런스'
  },
  {
    patterns: ['ux', 'user experience', 'ux research', '사용자 경험', '사용성', 'usability', 'heuristic'],
    path: 'UIUX/UX 리서치'
  },
  {
    patterns: ['ui', 'wireframe', 'mockup', 'prototype', 'ui pattern', 'interaction design', '화면 설계'],
    path: 'UIUX/UI 목업'
  },
  {
    patterns: ['svg', 'icon', 'icons', 'icon set', 'icon pack', 'vector asset', '일러스트 에셋'],
    path: 'UIUX/디자인 소스'
  },
  {
    patterns: ['color token', '컬러 토큰', 'design token', 'token generator', 'material design'],
    path: 'UIUX/디자인 시스템'
  },
  {
    patterns: ['google fonts', 'font', 'typography', 'typeface', '타이포', '서체'],
    path: 'UIUX/폰트'
  },
  {
    patterns: ['brand color', 'color palette', '컬러 팔레트', '색상', 'color hunt'],
    path: 'UIUX/디자인 시스템'
  },
  {
    patterns: ['after effects', 'motion', 'rive', 'animation', 'animista'],
    path: 'UIUX/디자인 레퍼런스'
  },
  {
    patterns: ['웹페이지 제작', '웹사이트 기획', '리뉴얼 기획', 'figma', 'pdf로 뽑', '접근성', '텍스트 컬러 시스템'],
    path: '강의/튜토리얼'
  },
  {
    patterns: ['notebook lm', 'notebooklm', 'gemini', 'midjourney', '3d icon ai', '프롬프트'],
    path: 'AI/범용 AI'
  },
  {
    patterns: ['baekjoon', '백준', 'programmers', '코딩테스트', 'coding test', '코딩 도장', 'sql 연습'],
    path: '강의/코딩연습'
  },
  {
    patterns: ['kaggle', 'uci machine learning repository', 'dataset', 'census', 'statistical reference datasets'],
    path: '통계/글로벌 통계'
  },
  {
    patterns: ['통계지리정보', 'e-나라지표', '국가통계포털', 'kosis', 'kostat'],
    path: '통계/국가통계'
  },
  {
    patterns: ['gemini', 'llm', 'gpt', 'prompt', 'ai agent', 'rag', '멀티모달'],
    path: 'AI/범용 AI'
  }
];

const TOOL_CATALOG = [
  { aliases: ['gemini'], domains: ['gemini.google.com'], categoryPath: 'AI/범용 AI', boost: 3 },
  { aliases: ['chatgpt', 'openai'], domains: ['chatgpt.com', 'openai.com', 'platform.openai.com'], categoryPath: 'AI/범용 AI', boost: 3 },
  { aliases: ['claude', 'anthropic'], domains: ['claude.ai', 'anthropic.com'], categoryPath: 'AI/범용 AI', boost: 3 },
  { aliases: ['perplexity'], domains: ['perplexity.ai'], categoryPath: 'AI/범용 AI', boost: 3 },
  { aliases: ['midjourney'], domains: ['midjourney.com'], categoryPath: 'AI/이미지 생성 AI', boost: 3 },
  { aliases: ['stability', 'stable diffusion'], domains: ['stability.ai'], categoryPath: 'AI/이미지 생성 AI', boost: 3 },
  { aliases: ['figma', 'stitch'], domains: ['figma.com', 'stitch.withgoogle.com'], categoryPath: 'UIUX/UI 목업', boost: 3 },
  { aliases: ['framer', 'webflow'], domains: ['framer.com', 'webflow.com'], categoryPath: 'UIUX/UI 목업', boost: 3 },
  { aliases: ['storybook', 'component gallery', 'flowbase', 'bootstrap', 'tailwind', 'shoelace'], domains: ['storybook.js.org', 'component.gallery', 'flowbase.co', 'getbootstrap.com', 'tailwindcss.com', 'shoelace.style', 'material.io', 'm3.material.io'], categoryPath: 'UIUX/디자인 시스템', boost: 3 },
  { aliases: ['logo', 'brand identity', 'rebrand', 'logobook', 'logggos', 'logo system'], domains: ['logobook.com', 'logggos.club', 'brandarchive.xyz', 'rebrand.gallery', 'logosystem.co'], categoryPath: 'UIUX/브랜드 레퍼런스', boost: 3 },
  {
    aliases: ['svg', 'icon', 'icons', 'heroicons', 'font awesome', 'noun project'],
    domains: ['svgrepo.com', 'flaticon.com', 'thenounproject.com', 'icons8.com', 'fontawesome.com', 'heroicons.com', 'iconify.design'],
    categoryPath: 'UIUX/디자인 소스',
    boost: 3
  },
  { aliases: ['google fonts', 'font'], domains: ['fonts.google.com', 'type.method.ac'], categoryPath: 'UIUX/폰트', boost: 3 },
  { aliases: ['brandcolors', 'color hunt', 'palette', 'leonardo'], domains: ['brandcolors.net', 'colorhunt.co', 'leonardocolor.io'], categoryPath: 'UIUX/디자인 시스템', boost: 3 },
  { aliases: ['rive', 'motion array', 'animista'], domains: ['rive.app', 'motionarray.com', 'animista.net'], categoryPath: 'UIUX/디자인 레퍼런스', boost: 2.5 },
  { aliases: ['kaggle', 'uci', 'dataset'], domains: ['kaggle.com', 'archive.ics.uci.edu'], categoryPath: '통계/글로벌 통계', boost: 3 },
  { aliases: ['baekjoon', 'programmers', '코딩테스트'], domains: ['acmicpc.net', 'school.programmers.co.kr'], categoryPath: '강의/코딩연습', boost: 3 },
  { aliases: ['notebooklm'], domains: ['notebooklm.google.com'], categoryPath: 'AI/범용 AI', boost: 3 },
  { aliases: ['landingfolio', 'designus', 'dbcut', 'dezign heroes', 'style safari', 'siteinspire', 'awwwards', 'saaspo', 'navbar gallery', 'cta gallery'], domains: ['landingfolio.com', 'designus.design', 'dbcut.com', 'stylesafari.xyz', 'style-safari.com', 'siteinspire.com', 'awwwards.com', 'saaspo.com', 'navbar.gallery', 'cta.gallery'], categoryPath: 'UIUX/디자인 레퍼런스', boost: 3 },
  { aliases: ['visualtap', 'design system'], domains: ['visualtap.design', 'atomizedesign.com'], categoryPath: 'UIUX/디자인 시스템', boost: 3 },
  { aliases: ['humaaans', 'illustration', 'shader', 'coolshapes', 'arrows'], domains: ['humaaans.com', 'ultima.storytale.io', 'shadergradient.co', 'coolshap.es', 'handyarrows.com', 'thiings.co'], categoryPath: 'UIUX/디자인 소스', boost: 3 },
  { aliases: ['stock photos', 'freestocks'], domains: ['shopify.com', 'freestocks.org'], categoryPath: 'UIUX/스톡 에셋', boost: 2.5 },
  { aliases: ['flutterflow'], domains: ['flutterflow.io'], categoryPath: 'UIUX/UI 목업', boost: 3 },
  { aliases: ['colab', 'google colab'], domains: ['colab.research.google.com'], categoryPath: '개발/백엔드', boost: 2.5 },
  { aliases: ['sql', 'weniv'], domains: ['sql.weniv.co.kr', 'weniv.co.kr'], categoryPath: '강의/코딩연습', boost: 3 }
];

const SCORING_RULES = {
  'AI/범용 AI': ['ai', 'llm', 'prompt', 'gpt', 'gemini', 'claude', 'assistant', 'agent'],
  'AI/이미지 생성 AI': ['image', '이미지', 'diffusion', 'midjourney', 'stable', 'generation'],
  'UIUX/UI 목업': ['ui', 'ux', 'wireframe', 'mockup', 'prototype', 'pattern', 'design tool', 'stitch'],
  'UIUX/디자인 시스템': ['design system', 'component', 'ui kit', 'storybook', 'tokens', 'color', 'palette', 'contrast', 'brand color', 'color token', 'hex', 'material color'],
  'UIUX/브랜드 레퍼런스': ['logo', 'logobook', 'brand identity', 'rebrand', 'wordmark', 'symbol', 'emblem'],
  'UIUX/UX 리서치': ['ux research', 'usability', 'heuristic', 'case study', 'user research'],
  'UIUX/디자인 소스': ['svg', 'icon', 'icons', 'vector', 'glyph', 'pictogram', 'asset pack'],
  'UIUX/디자인 레퍼런스': ['inspiration', 'showcase', 'gallery', 'portfolio'],
  'UIUX/스톡 에셋': ['stock', 'asset', 'photo', 'illustration'],
  'UIUX/폰트': ['font', 'typography', 'typeface', 'google fonts', 'kern'],
  '개발/프론트': ['frontend', 'react', 'next', 'vue', 'css', 'javascript'],
  '개발/백엔드': ['backend', 'server', 'api', 'node', 'database'],
  '개발/문서': ['docs', 'documentation', 'reference', 'manual'],
  '개발/깃 레포': ['github', 'gitlab', 'repository', 'repo'],
  '통계/국가통계': ['kosis', 'data.go.kr', '국가통계', '한국 통계', 'index.go.kr', 'kostat', 'e-나라지표'],
  '통계/글로벌 통계': ['worldbank', 'oecd', 'global data', '국제 통계', 'kaggle', 'uci', 'census'],
  '통계/대시보드': ['dashboard', 'chart', 'visualization'],
  '인프라/AWS': ['aws', 'amazon web services'],
  '인프라/클라우드 DevOps': ['kubernetes', 'terraform', 'devops', 'ci/cd', 'cloud'],
  '인프라/모니터링': ['monitoring', 'observability', 'log', 'grafana'],
  '강의/튜토리얼': ['tutorial', 'guide', 'how to', '문서'],
  '강의/코딩연습': ['practice', 'kata', 'leetcode', 'problem', 'boj', 'baekjoon', 'programmers', '코딩테스트', 'sql'],
  '강의/정리노트': ['요약', '정리', 'cheatsheet', 'notes']
};

const LEGACY_PATH_MAP = {
  'AI/에이전트/자동화': 'AI/에이전트 자동화',
  'UIUX/UI 목업/패턴': 'UIUX/UI 목업',
  'UIUX/디자인 시스템/컴포넌트': 'UIUX/디자인 시스템',
  'UIUX/브랜드/레퍼런스': 'UIUX/브랜드 레퍼런스',
  'UIUX/UX 레퍼런스/리서치': 'UIUX/UX 리서치',
  'UIUX/디자인 소스/SVG·에셋': 'UIUX/디자인 소스',
  'Design/레퍼런스/인스피레이션': 'UIUX/디자인 레퍼런스',
  'Design/스톡/에셋(이미지·아이콘)': 'UIUX/스톡 에셋',
  'Design/폰트/타이포': 'UIUX/폰트',
  'Design/컬러/툴': 'UIUX/디자인 시스템',
  '개발/문서/레퍼런스': '개발/문서',
  '개발/깃/레포': '개발/깃 레포',
  '통계/국가통계(한국)': '통계/국가통계',
  '인프라/클라우드/DevOps': '인프라/클라우드 DevOps',
  '인프라/모니터링/로그': '인프라/모니터링',
  '강의/온라인 강의 플랫폼': '강의/온라인 강의',
  '강의/튜토리얼/학습자료': '강의/튜토리얼',
  '강의/코딩연습/문제풀이': '강의/코딩연습',
  '강의/정리/요약노트': '강의/정리노트'
};

const LEGACY_TWO_LEVEL_MAP = {
  'Design/레퍼런스': 'UIUX/디자인 레퍼런스',
  'Design/스톡 에셋': 'UIUX/스톡 에셋',
  'Design/폰트': 'UIUX/폰트',
  'Design/컬러': 'UIUX/디자인 시스템',
  'UIUX/컬러': 'UIUX/디자인 시스템'
};

function storageGet(keys) {
  return new Promise((resolve) => chrome.storage.local.get(keys, resolve));
}

function storageSet(values) {
  return new Promise((resolve) => chrome.storage.local.set(values, resolve));
}

async function setRunStatus(status) {
  await storageSet({ runStatus: status });
}

function bookmarksGetTree() {
  return new Promise((resolve) => chrome.bookmarks.getTree(resolve));
}

function bookmarksGetChildren(id) {
  return new Promise((resolve) => chrome.bookmarks.getChildren(id, resolve));
}

function bookmarksCreate(details) {
  return new Promise((resolve, reject) => {
    chrome.bookmarks.create(details, (node) => {
      if (chrome.runtime.lastError) {
        reject(new Error(chrome.runtime.lastError.message));
      } else {
        resolve(node);
      }
    });
  });
}

function bookmarksMove(id, destination) {
  return new Promise((resolve, reject) => {
    chrome.bookmarks.move(id, destination, (node) => {
      if (chrome.runtime.lastError) {
        reject(new Error(chrome.runtime.lastError.message));
      } else {
        resolve(node);
      }
    });
  });
}

function bookmarksSearch(query) {
  return new Promise((resolve) => chrome.bookmarks.search(query, resolve));
}

function bookmarksGetSubTree(id) {
  return new Promise((resolve) => chrome.bookmarks.getSubTree(id, resolve));
}

function alarmCreate() {
  chrome.alarms.create(ALARM_NAME, { periodInMinutes: RUN_INTERVAL_MIN });
}

async function ensureAlarm() {
  const alarm = await chrome.alarms.get(ALARM_NAME);
  if (!alarm) {
    alarmCreate();
  }
}

function isAllowedPath(path) {
  return ALLOWED_PATHS.includes(path) && path.split('/').length === 2;
}

function getHost(rawUrl) {
  try {
    return new URL(rawUrl).hostname.toLowerCase();
  } catch (_e) {
    return '';
  }
}

function parseUrlParts(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    return {
      host: parsed.hostname.toLowerCase(),
      path: parsed.pathname.toLowerCase(),
      query: parsed.search.toLowerCase()
    };
  } catch (_e) {
    return { host: '', path: '', query: '' };
  }
}

function matchDomainRule(url) {
  const host = getHost(url);
  if (!host) return null;

  for (const [domain, categoryPath] of Object.entries(DOMAIN_RULES)) {
    if (host === domain || host.endsWith(`.${domain}`)) {
      return categoryPath;
    }
  }
  return null;
}

function matchKeywordRule(bookmark) {
  const title = bookmark?.title || '';
  const url = bookmark?.url || '';
  const lowered = `${title} ${url}`.toLowerCase();

  const aiRegex = /(^|[^a-z])ai([^a-z]|$)/i;
  if (
    aiRegex.test(lowered) ||
    /제미나이|인공지능|ai tools?|ai tool|freepik ai|notebook ?lm/i.test(lowered)
  ) {
    return 'AI/범용 AI';
  }

  for (const rule of KEYWORD_RULES) {
    if ((rule.patterns || []).some((pattern) => lowered.includes(String(pattern).toLowerCase()))) {
      return rule.path;
    }
  }
  return null;
}

function buildSearchText(bookmark) {
  const parts = parseUrlParts(bookmark?.url || '');
  return {
    host: parts.host,
    path: parts.path,
    query: parts.query,
    title: (bookmark?.title || '').toLowerCase(),
    merged: `${parts.host} ${parts.path} ${parts.query} ${(bookmark?.title || '').toLowerCase()}`
  };
}

function scoreWithCatalogAndSignals(bookmark) {
  const text = buildSearchText(bookmark);
  const scoreMap = new Map();
  const evidenceMap = new Map();

  function addScore(path, score, reason) {
    scoreMap.set(path, (scoreMap.get(path) || 0) + score);
    const evidences = evidenceMap.get(path) || [];
    evidences.push(reason);
    evidenceMap.set(path, evidences);
  }

  for (const tool of TOOL_CATALOG) {
    for (const domain of tool.domains) {
      if (text.host === domain || text.host.endsWith(`.${domain}`)) {
        addScore(tool.categoryPath, tool.boost || 2, `catalog-domain:${domain}`);
      }
    }
    for (const alias of tool.aliases) {
      if (text.merged.includes(alias.toLowerCase())) {
        addScore(tool.categoryPath, 1, `catalog-alias:${alias}`);
      }
    }
  }

  for (const [categoryPath, patterns] of Object.entries(SCORING_RULES)) {
    for (const pattern of patterns) {
      const normalized = pattern.toLowerCase();
      if (text.title.includes(normalized)) {
        addScore(categoryPath, 1, `title:${pattern}`);
      } else if (text.path.includes(normalized) || text.query.includes(normalized) || text.host.includes(normalized)) {
        addScore(categoryPath, 0.8, `url:${pattern}`);
      }
    }
  }

  const ranked = [...scoreMap.entries()]
    .filter(([path]) => isAllowedPath(path))
    .sort((a, b) => b[1] - a[1]);

  const best = ranked[0] || null;
  const second = ranked[1] || null;
  if (!best) {
    return null;
  }

  return {
    bestPath: best[0],
    bestScore: best[1],
    secondScore: second ? second[1] : 0,
    evidence: evidenceMap.get(best[0]) || [],
    candidates: ranked.slice(0, 3).map(([path, score]) => ({ path, score }))
  };
}

function classifyByRules(bookmark) {
  const byDomain = matchDomainRule(bookmark.url);
  if (byDomain) {
    return { categoryPath: byDomain, confidence: 1, reason: 'domain-rule', evidence: [`domain:${getHost(bookmark.url)}`] };
  }

  const byKeyword = matchKeywordRule(bookmark);
  if (byKeyword) {
    return { categoryPath: byKeyword, confidence: 0.9, reason: 'keyword-rule', evidence: ['keyword-rule-exact'] };
  }

  const scored = scoreWithCatalogAndSignals(bookmark);
  if (scored) {
    const scoreGap = scored.bestScore - scored.secondScore;
    if (scored.bestScore >= LOCAL_STRONG_SCORE_THRESHOLD && scoreGap >= LOCAL_SCORE_GAP_THRESHOLD) {
      return {
        categoryPath: scored.bestPath,
        confidence: Math.min(0.95, 0.72 + scored.bestScore * 0.04),
        reason: 'local-score-strong',
        evidence: scored.evidence,
        candidates: scored.candidates
      };
    }
    return {
      categoryPath: REVIEW_PATH,
      confidence: 0.5,
      reason: 'local-score-weak',
      evidence: scored.evidence,
      candidates: scored.candidates
    };
  }

  return null;
}

function findBookmarksBarId(tree) {
  const root = tree[0];
  if (!root || !Array.isArray(root.children)) {
    throw new Error('북마크 루트를 찾을 수 없습니다.');
  }

  const barNode = root.children.find((node) => node.id === '1') || root.children[0];
  if (!barNode) {
    throw new Error('북마크 바를 찾을 수 없습니다.');
  }
  return barNode.id;
}

async function ensureFolderPath(barId, categoryPath) {
  if (!isAllowedPath(categoryPath)) {
    throw new Error(`허용되지 않은 경로: ${categoryPath}`);
  }

  const parts = categoryPath.split('/');
  let parentId = barId;

  for (const part of parts) {
    const children = await bookmarksGetChildren(parentId);
    let folder = children.find((node) => !node.url && node.title === part);
    if (!folder) {
      folder = await bookmarksCreate({ parentId, title: part });
    }
    parentId = folder.id;
  }

  return parentId;
}

async function ensureTopLevelFolders(barId) {
  for (const folderName of TOP_LEVEL) {
    const children = await bookmarksGetChildren(barId);
    const exists = children.some((node) => !node.url && node.title === folderName);
    if (!exists) {
      await bookmarksCreate({ parentId: barId, title: folderName });
    }
  }
}

async function findInboxFolder(barId) {
  const barChildren = await bookmarksGetChildren(barId);
  let inbox = barChildren.find((node) => !node.url && node.title === INBOX_FOLDER_NAME);

  if (!inbox) {
    const all = await bookmarksSearch(INBOX_FOLDER_NAME);
    inbox = all.find((node) => !node.url && node.title === INBOX_FOLDER_NAME);
  }

  if (!inbox) {
    inbox = await bookmarksCreate({ parentId: barId, title: INBOX_FOLDER_NAME });
  }

  return inbox;
}

async function getAllBookmarksByUrl() {
  const tree = await bookmarksGetTree();
  const byUrl = new Map();

  function walk(node) {
    if (node.url) {
      const list = byUrl.get(node.url) || [];
      list.push(node);
      byUrl.set(node.url, list);
      return;
    }

    if (Array.isArray(node.children)) {
      node.children.forEach(walk);
    }
  }

  walk(tree[0]);
  return byUrl;
}

function sanitizeServerCategoryPath(path) {
  if (!path || !isAllowedPath(path)) {
    return REVIEW_PATH;
  }
  return path;
}

function sanitizeScope(scope) {
  if (scope === RUN_SCOPE_ALL) return RUN_SCOPE_ALL;
  if (scope === RUN_SCOPE_REVIEW) return RUN_SCOPE_REVIEW;
  if (scope === RUN_SCOPE_MIGRATE) return RUN_SCOPE_MIGRATE;
  return DEFAULT_RUN_SCOPE;
}

function parseExcludedFolderNames(rawNames) {
  if (!Array.isArray(rawNames)) return [];
  return rawNames
    .map((name) => (typeof name === 'string' ? name.trim() : ''))
    .filter(Boolean);
}

function collectFolderIdsByTitle(treeRoot, targetTitles) {
  const ids = new Set();
  function walk(node) {
    if (!node) return;
    if (!node.url && targetTitles.has(node.title)) {
      ids.add(node.id);
    }
    if (Array.isArray(node.children)) {
      node.children.forEach(walk);
    }
  }
  walk(treeRoot);
  return ids;
}

function collectManagedRootIds(treeRoot, barId, inboxId) {
  const ids = new Set([inboxId]);
  if (!treeRoot || !Array.isArray(treeRoot.children)) {
    return ids;
  }
  const barNode = treeRoot.children.find((node) => node.id === barId);
  if (!barNode || !Array.isArray(barNode.children)) {
    return ids;
  }
  for (const child of barNode.children) {
    if (!child.url && TOP_LEVEL.includes(child.title)) {
      ids.add(child.id);
    }
  }
  return ids;
}

async function findFolderIdByPath(barId, folderPath) {
  const parts = folderPath.split('/');
  let parentId = barId;
  for (const part of parts) {
    const children = await bookmarksGetChildren(parentId);
    const folder = children.find((node) => !node.url && node.title === part);
    if (!folder) return null;
    parentId = folder.id;
  }
  return parentId;
}

async function collectLinksUnderFolder(folderId) {
  const subtree = await bookmarksGetSubTree(folderId);
  const root = Array.isArray(subtree) ? subtree[0] : null;
  const links = [];
  function walk(node) {
    if (!node) return;
    if (node.url) {
      links.push(node);
      return;
    }
    if (Array.isArray(node.children)) {
      node.children.forEach(walk);
    }
  }
  walk(root);
  return links;
}

function collectBookmarksForAllScan(treeRoot, blockedByManagedIds, blockedByExcludedIds) {
  const targets = [];
  const diagnostics = {
    totalLinksSeen: 0,
    skippedByManaged: 0,
    skippedByExcluded: 0,
    candidates: 0
  };

  function walk(node, managedBlocked, excludedBlocked) {
    if (!node) return;
    if (node.url) {
      diagnostics.totalLinksSeen += 1;
      if (managedBlocked) {
        diagnostics.skippedByManaged += 1;
        return;
      }
      if (excludedBlocked) {
        diagnostics.skippedByExcluded += 1;
        return;
      }
      targets.push(node);
      diagnostics.candidates += 1;
      return;
    }
    const currentManagedBlocked = managedBlocked || blockedByManagedIds.has(node.id);
    const currentExcludedBlocked = excludedBlocked || blockedByExcludedIds.has(node.id);
    if (Array.isArray(node.children)) {
      node.children.forEach((child) => walk(child, currentManagedBlocked, currentExcludedBlocked));
    }
  }
  walk(treeRoot, false, false);
  return { targets, diagnostics };
}

function resolveCategoryPathFromLegacyFolderPath(pathParts) {
  if (!Array.isArray(pathParts) || pathParts.length === 0) {
    return REVIEW_PATH;
  }

  for (let i = 0; i < pathParts.length - 1; i += 1) {
    const twoSegment = pathParts.slice(i, i + 2).join('/');
    if (LEGACY_TWO_LEVEL_MAP[twoSegment]) {
      return LEGACY_TWO_LEVEL_MAP[twoSegment];
    }
  }

  for (let i = 0; i < pathParts.length; i += 1) {
    if (!TOP_LEVEL.includes(pathParts[i])) {
      continue;
    }
    const relative = pathParts.slice(i);
    if (relative.length < 3) {
      return null;
    }

    const threeSegment = relative.slice(0, 3).join('/');
    if (LEGACY_PATH_MAP[threeSegment]) {
      return LEGACY_PATH_MAP[threeSegment];
    }

    const firstTwo = relative.slice(0, 2).join('/');
    if (isAllowedPath(firstTwo)) {
      return firstTwo;
    }
    return REVIEW_PATH;
  }

  return null;
}

function collectLegacyMigrationTargets(treeRoot) {
  const targets = [];
  const diagnostics = {
    totalLinksSeen: 0,
    legacyCandidates: 0
  };

  function walk(node, folderPathParts) {
    if (!node) return;
    if (node.url) {
      diagnostics.totalLinksSeen += 1;
      const targetPath = resolveCategoryPathFromLegacyFolderPath(folderPathParts);
      if (targetPath) {
        diagnostics.legacyCandidates += 1;
        targets.push({
          node,
          forcedTargetPath: targetPath,
          sourceFolderPath: folderPathParts.join('/'),
          forcedReason: 'legacy-folder-migration'
        });
      }
      return;
    }

    const nextParts = node.title ? [...folderPathParts, node.title] : folderPathParts;
    if (Array.isArray(node.children)) {
      node.children.forEach((child) => walk(child, nextParts));
    }
  }

  walk(treeRoot, []);
  return { targets, diagnostics };
}

async function classifyWithServer(bookmark, localSharedToken, localHints) {
  try {
    if (!localSharedToken) {
      return { categoryPath: REVIEW_PATH, confidence: 0, reason: 'server-no-token' };
    }

    const response = await fetch(SERVER_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-LOCAL-AUTH': localSharedToken
      },
      body: JSON.stringify({
        url: bookmark.url,
        title: bookmark.title || '',
        localHints: localHints || null
      })
    });

    if (!response.ok) {
      return { categoryPath: REVIEW_PATH, confidence: 0, reason: `server-http-${response.status}` };
    }

    const data = await response.json();
    const confidence = Number.isFinite(Number(data?.confidence)) ? Number(data.confidence) : 0;
    const categoryPath = sanitizeServerCategoryPath(data?.categoryPath);

    if (confidence < 0.6) {
      const lowReason = typeof data?.reason === 'string' && data.reason ? data.reason : 'unknown';
      return {
        categoryPath: REVIEW_PATH,
        confidence,
        reason: `server-low-confidence:${lowReason}`,
        evidence: Array.isArray(data?.matchedSignals) ? data.matchedSignals : [],
        serverSource: data?.source || null,
        serverMetadata: data?.metadata || null
      };
    }

    return {
      categoryPath,
      confidence,
      reason: 'server-llm',
      evidence: Array.isArray(data?.matchedSignals) ? data.matchedSignals : [],
      serverSource: data?.source || 'llm',
      serverMetadata: data?.metadata || null
    };
  } catch (_e) {
    return { categoryPath: REVIEW_PATH, confidence: 0, reason: 'server-error' };
  }
}

async function acquireRunLock() {
  const { runLock } = await storageGet(['runLock']);
  const now = Date.now();
  if (runLock && typeof runLock.startedAt === 'number' && now - runLock.startedAt < LOCK_STALE_MS) {
    return false;
  }

  await storageSet({ runLock: { startedAt: now } });
  return true;
}

async function releaseRunLock() {
  await storageSet({ runLock: null });
}

async function runOrganizer(options = {}) {
  const dryRun = Boolean(options.dryRun);
  const trigger = options.trigger || 'manual';
  const scope = sanitizeScope(options.scope);
  const excludedFolderNames = parseExcludedFolderNames(options.excludedFolderNames || []);

  const lockAcquired = await acquireRunLock();
  if (!lockAcquired) {
    const { runStatus } = await storageGet(['runStatus']);
    return {
      ok: false,
      message: '이미 정리 작업이 실행 중입니다.',
      dryRun,
      trigger,
      startedAt: new Date().toISOString(),
      finishedAt: new Date().toISOString(),
      processed: 0,
      moved: 0,
      details: [],
      runStatus: runStatus || null
    };
  }

  const report = {
    ok: true,
    dryRun,
    trigger,
    scope,
    excludedFolderNames,
    startedAt: new Date().toISOString(),
    finishedAt: null,
    processed: 0,
    moved: 0,
    stats: {
      ruleMatched: 0,
      serverRequested: 0,
      serverClassified: 0,
      serverFailed: 0,
      lowConfidence: 0,
      duplicatesRerouted: 0,
      reviewTargeted: 0,
      scanTotalLinksSeen: 0,
      scanSkippedByManaged: 0,
      scanSkippedByExcluded: 0,
      scanCandidatesBeforeLimit: 0,
      legacyCandidatesBeforeLimit: 0,
      reasonCounts: {}
    },
    details: [],
    errors: []
  };

  const moveRecords = [];
  await setRunStatus({
    state: 'running',
    mode: 'organize',
    scope,
    dryRun,
    trigger,
    startedAt: report.startedAt,
    processed: 0,
    total: 0,
    moved: 0,
    message: '초기화 중'
  });

  try {
    const tree = await bookmarksGetTree();
    const rootNode = tree[0];
    const barId = findBookmarksBarId(tree);
    await ensureTopLevelFolders(barId);
    const inbox = await findInboxFolder(barId);

    let targets = [];
    if (scope === 'all-except-excluded') {
      const excludedByNameIds = collectFolderIdsByTitle(rootNode, new Set(excludedFolderNames));
      const scanResult = collectBookmarksForAllScan(rootNode, new Set(), excludedByNameIds);
      report.stats.scanTotalLinksSeen = scanResult.diagnostics.totalLinksSeen;
      report.stats.scanSkippedByManaged = scanResult.diagnostics.skippedByManaged;
      report.stats.scanSkippedByExcluded = scanResult.diagnostics.skippedByExcluded;
      report.stats.scanCandidatesBeforeLimit = scanResult.diagnostics.candidates;
      targets = scanResult.targets.slice(0, MAX_ITEMS_PER_RUN).map((node) => ({ node }));
    } else if (scope === RUN_SCOPE_REVIEW) {
      const reviewFolderId = await findFolderIdByPath(barId, REVIEW_PATH);
      if (reviewFolderId) {
        const reviewTargets = (await collectLinksUnderFolder(reviewFolderId)).slice(0, MAX_ITEMS_PER_RUN);
        targets = reviewTargets.map((node) => ({ node }));
        report.stats.scanCandidatesBeforeLimit = reviewTargets.length;
      }
    } else if (scope === RUN_SCOPE_MIGRATE) {
      const legacyScan = collectLegacyMigrationTargets(rootNode);
      report.stats.scanTotalLinksSeen = legacyScan.diagnostics.totalLinksSeen;
      report.stats.legacyCandidatesBeforeLimit = legacyScan.diagnostics.legacyCandidates;
      targets = legacyScan.targets.slice(0, MAX_ITEMS_PER_RUN);
    } else {
      const inboxChildren = await bookmarksGetChildren(inbox.id);
      targets = inboxChildren.filter((node) => Boolean(node.url)).slice(0, MAX_ITEMS_PER_RUN).map((node) => ({ node }));
    }
    await setRunStatus({
      state: 'running',
      mode: 'organize',
      scope,
      dryRun,
      trigger,
      startedAt: report.startedAt,
      processed: 0,
      total: targets.length,
      moved: 0,
      message: '분류/이동 진행 중'
    });

    const allByUrl = await getAllBookmarksByUrl();
    const { localSharedToken } = await storageGet(['localSharedToken']);

    for (const item of targets) {
      const node = item.node;
      report.processed += 1;

      let result;
      if (item.forcedTargetPath) {
        result = {
          categoryPath: item.forcedTargetPath,
          confidence: 0.95,
          reason: item.forcedReason || 'forced-target',
          evidence: [item.sourceFolderPath || 'legacy-path']
        };
      } else {
        const ruleResult = classifyByRules(node);
        if (ruleResult && ruleResult.reason !== 'local-score-weak') {
          report.stats.ruleMatched += 1;
        }
        if (!ruleResult || ruleResult.reason === 'local-score-weak') {
          report.stats.serverRequested += 1;
        }
        const localHints = {
          host: parseUrlParts(node.url).host,
          title: node.title || '',
          localRuleReason: ruleResult?.reason || null,
          localCandidates: ruleResult?.candidates || []
        };
        result =
          !ruleResult || ruleResult.reason === 'local-score-weak'
            ? await classifyWithServer(node, localSharedToken, localHints)
            : ruleResult;
      }
      const reasonKey = result.reason || 'unknown';
      report.stats.reasonCounts[reasonKey] = (report.stats.reasonCounts[reasonKey] || 0) + 1;

      if (reasonKey === 'server-llm') {
        report.stats.serverClassified += 1;
      }
      if (
        reasonKey === 'server-no-token' ||
        reasonKey === 'server-error' ||
        reasonKey.startsWith('server-low-confidence') ||
        reasonKey.startsWith('server-http-')
      ) {
        report.stats.serverFailed += 1;
      }
      if (reasonKey.startsWith('server-low-confidence')) {
        report.stats.lowConfidence += 1;
      }

      let targetPath = sanitizeServerCategoryPath(result.categoryPath);
      const duplicates = (allByUrl.get(node.url) || []).filter((x) => x.id !== node.id);
      if (duplicates.length > 0) {
        targetPath = REVIEW_PATH;
        report.stats.duplicatesRerouted += 1;
      }

      if (!isAllowedPath(targetPath)) {
        targetPath = REVIEW_PATH;
      }
      if (targetPath === REVIEW_PATH) {
        report.stats.reviewTargeted += 1;
      }

      const toParentId = await ensureFolderPath(barId, targetPath);

      const detail = {
        bookmarkId: node.id,
        title: node.title,
        url: node.url,
        fromParentId: node.parentId,
        fromIndex: node.index,
        toParentId,
        toPath: targetPath,
        classificationReason: result.reason,
        confidence: result.confidence,
        evidence: result.evidence || [],
        candidates: result.candidates || [],
        serverSource: result.serverSource || null,
        serverMetadata: result.serverMetadata || null,
        migrationSourcePath: item.sourceFolderPath || null,
        duplicateDetected: duplicates.length > 0,
        dryRun
      };

      report.details.push(detail);

      if (!dryRun) {
        if (node.parentId !== toParentId) {
          const movedNode = await bookmarksMove(node.id, { parentId: toParentId });
          moveRecords.push({
            bookmarkId: node.id,
            fromParentId: node.parentId,
            fromIndex: node.index,
            toParentId,
            toIndex: movedNode?.index
          });
          report.moved += 1;
        }
      }

      await setRunStatus({
        state: 'running',
        mode: 'organize',
        scope,
        dryRun,
        trigger,
        startedAt: report.startedAt,
        processed: report.processed,
        total: targets.length,
        moved: report.moved,
        message: '분류/이동 진행 중'
      });
    }

    if (!dryRun) {
      await storageSet({ lastMoveRecords: moveRecords });
    }
  } catch (error) {
    report.ok = false;
    report.errors.push(error.message || '알 수 없는 오류');
  } finally {
    report.finishedAt = new Date().toISOString();
    await storageSet({ lastRunReport: report });
    await setRunStatus({
      state: 'idle',
      mode: 'organize',
      scope,
      dryRun,
      trigger,
      startedAt: report.startedAt,
      finishedAt: report.finishedAt,
      processed: report.processed,
      total: report.processed,
      moved: report.moved,
      message: report.ok ? '완료' : '오류로 종료'
    });
    await releaseRunLock();
  }

  return report;
}

async function undoLastRun() {
  const { lastMoveRecords } = await storageGet(['lastMoveRecords']);
  const records = Array.isArray(lastMoveRecords) ? lastMoveRecords : [];

  if (records.length === 0) {
    return { ok: false, message: '되돌릴 실행 기록이 없습니다.', restored: 0 };
  }

  const lockAcquired = await acquireRunLock();
  if (!lockAcquired) {
    return { ok: false, message: '다른 실행이 진행 중이라 Undo를 할 수 없습니다.', restored: 0 };
  }

  let restored = 0;
  const errors = [];
  await setRunStatus({
    state: 'running',
    mode: 'undo',
    startedAt: new Date().toISOString(),
    processed: 0,
    total: records.length,
    moved: 0,
    message: 'Undo 진행 중'
  });

  try {
    for (let i = records.length - 1; i >= 0; i -= 1) {
      const record = records[i];
      try {
        await bookmarksMove(record.bookmarkId, {
          parentId: record.fromParentId,
          index: record.fromIndex
        });
        restored += 1;
        await setRunStatus({
          state: 'running',
          mode: 'undo',
          startedAt: new Date().toISOString(),
          processed: restored,
          total: records.length,
          moved: restored,
          message: 'Undo 진행 중'
        });
      } catch (error) {
        errors.push(`bookmarkId ${record.bookmarkId}: ${error.message}`);
      }
    }

    await storageSet({ lastMoveRecords: [] });
    const result = {
      ok: errors.length === 0,
      message: errors.length === 0 ? 'Undo가 완료되었습니다.' : '일부 북마크 Undo에 실패했습니다.',
      restored,
      errors
    };
    await storageSet({ lastUndoReport: result });
    return result;
  } finally {
    await setRunStatus({
      state: 'idle',
      mode: 'undo',
      finishedAt: new Date().toISOString(),
      processed: restored,
      total: records.length,
      moved: restored,
      message: errors.length === 0 ? 'Undo 완료' : 'Undo 일부 실패'
    });
    await releaseRunLock();
  }
}

chrome.runtime.onInstalled.addListener(() => {
  alarmCreate();
});

chrome.runtime.onStartup.addListener(() => {
  ensureAlarm();
});

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name !== ALARM_NAME) return;
  await runOrganizer({ dryRun: false, trigger: 'alarm', scope: DEFAULT_RUN_SCOPE, excludedFolderNames: [] });
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type === 'RUN_NOW') {
    runOrganizer({
      dryRun: Boolean(message?.dryRun),
      trigger: 'manual',
      scope: message?.scope,
      excludedFolderNames: message?.excludedFolderNames
    })
      .then((report) => sendResponse(report))
      .catch((error) => sendResponse({ ok: false, message: error.message }));
    return true;
  }

  if (message?.type === 'UNDO_LAST') {
    undoLastRun()
      .then((result) => sendResponse(result))
      .catch((error) => sendResponse({ ok: false, message: error.message }));
    return true;
  }

  if (message?.type === 'GET_LAST_REPORT') {
    storageGet(['lastRunReport', 'lastUndoReport', 'localSharedToken', 'runScope', 'excludedFolderNames', 'runStatus']).then((data) => sendResponse(data));
    return true;
  }

  if (message?.type === 'SET_TOKEN') {
    const token = typeof message?.token === 'string' ? message.token.trim() : '';
    storageSet({ localSharedToken: token }).then(() => sendResponse({ ok: true }));
    return true;
  }

  if (message?.type === 'SET_RUN_SETTINGS') {
    const scope = sanitizeScope(message?.scope);
    const excludedFolderNames = parseExcludedFolderNames(message?.excludedFolderNames || []);
    storageSet({ runScope: scope, excludedFolderNames }).then(() => sendResponse({ ok: true }));
    return true;
  }

  if (message?.type === 'GET_RUN_STATUS') {
    storageGet(['runStatus', 'runLock']).then((data) => sendResponse(data));
    return true;
  }

  if (message?.type === 'CLEAR_RUN_LOCK') {
    storageSet({
      runLock: null,
      runStatus: {
        state: 'idle',
        mode: 'manual-clear',
        finishedAt: new Date().toISOString(),
        processed: 0,
        total: 0,
        moved: 0,
        message: '수동 잠금 해제됨'
      }
    }).then(() => sendResponse({ ok: true }));
    return true;
  }

  return false;
});
