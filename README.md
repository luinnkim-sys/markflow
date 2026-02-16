# 개인용 북마크 자동 정리 MVP

Chrome Extension(MV3) + Node.js 로컬 서버 조합으로, `📥 인박스` 폴더의 북마크 링크를 주기적으로 자동 분류/이동합니다.

## 프로젝트 구조

- `/Users/gayoungji/Documents/New project/chrome-extension`
  - `manifest.json`
  - `service_worker.js`
  - `popup.html`
  - `popup.js`
- `/Users/gayoungji/Documents/New project/classifier-server`
  - `package.json`
  - `server.js`
  - `.env.example`

## 동작 개요

1. 확장은 `📥 인박스` 폴더를 찾고(없으면 북마크 바에 생성) 인박스 직속 링크만 대상으로 처리합니다.
2. 1차 규칙 분류(도메인/키워드)를 우선 적용합니다.
3. 규칙으로 분류 못 한 항목은 툴 사전/점수 기반 로컬 추론 후, 약한 케이스만 로컬 서버 `POST http://127.0.0.1:8787/classify`로 분류 요청합니다.
4. 서버 응답 `confidence < 0.6` 또는 실패 시 `기타/검토필요`로 강제합니다.
5. 대상 폴더는 화이트리스트(`ALLOWED_PATHS`) 내부에서만 생성/이동합니다.
6. 동일 URL이 이미 북마크 어딘가에 있으면 기본적으로 `기타/검토필요`로 이동합니다.
7. UIUX 소스 자산은 `UIUX/디자인 소스` 경로로 분류됩니다.
8. 폴더 경로는 `상위/하위` 2단계만 허용됩니다.
9. `Design` 최상위는 사용하지 않고 관련 항목은 모두 `UIUX/*` 하위로 통합합니다.

## 서버 실행 방법

1. 의존성 설치

```bash
cd /Users/gayoungji/Documents/New\ project/classifier-server
npm install
```

2. 환경 변수 파일 생성

```bash
cp .env.example .env
```

3. `.env` 설정

- `OPENAI_API_KEY`: OpenAI API 키
- `MODEL`: 분류 모델명 (예: `gpt-4.1-mini`)
- `LOCAL_SHARED_TOKEN`: 확장과 공유할 토큰
- `PORT`: 기본 `8787`

4. 서버 실행

```bash
npm start
```

서버는 `127.0.0.1`에서만 리슨합니다.

서버 분류 캐시 초기화(필요 시):

```bash
curl -X POST http://127.0.0.1:8787/cache/clear -H "X-LOCAL-AUTH:YOUR_LOCAL_SHARED_TOKEN"
```

## 확장 로드 방법

1. Chrome에서 `chrome://extensions` 열기
2. 우상단 `개발자 모드` 켜기
3. `압축해제된 확장 프로그램을 로드` 클릭
4. `/Users/gayoungji/Documents/New project/chrome-extension` 선택
5. 확장 팝업에서 `LOCAL_SHARED_TOKEN` 입력 후 저장

## 자동 실행/수동 실행

- 자동 실행: `chrome.alarms`로 6시간마다 실행
- 수동 실행: 팝업의 `지금 정리 실행`
- 실행 범위:
  - `인박스만 정리`: 기존 동작(📥 인박스 직속 링크만)
  - `전체 스캔(제외 폴더 제외)`: 북마크 전체(이미 분류된 폴더 포함)를 대상으로 하되 사용자 제외 폴더명과 하위 트리는 제외
  - `검토필요 재분류`: `기타/검토필요` 폴더(하위 포함) 링크만 재분류
  - `기존 3단계 폴더 정리`: 과거 3단계 폴더(예: `UIUX/UI 목업/패턴`)의 링크를 현재 2단계 규칙 폴더로 자동 이동
- 제외 폴더 이름: 팝업에서 쉼표로 입력한 폴더명은 해당 폴더와 하위 트리를 전체 스캔에서 제외
- Dry-run: 팝업 체크박스 활성화 후 실행하면 실제 이동 없이 리포트만 생성
- Undo: `Undo 마지막 실행`으로 마지막 실제 이동만 되돌림

## 검토필요 상세 기준표

- `UIUX/디자인 시스템`
  - 신호: `material design`, `component`, `bootstrap`, `tailwind`, `shoelace`, `flowbase`, `component gallery`, `color token`, `palette`, `brand color`
- `UIUX/브랜드 레퍼런스`
  - 신호: `logo`, `brand identity`, `rebrand`, `wordmark`, `symbol`, `logobook`
- `UIUX/디자인 소스`
  - 신호: `svg`, `icon`, `vector`, `illustration library`, `shader`, `shape`, `arrow`, `asset`
- `UIUX/디자인 레퍼런스`
  - 신호: `web design inspiration`, `gallery`, `showcase`, `hero section`, `navbar`, `cta`, `siteinspire`, `awwwards`
- `UIUX/디자인 레퍼런스`
  - 신호: `motion`, `after effects`, `rive`, `animation`, `design heroes`, `style safari`
- `UIUX/폰트`
  - 신호: `font`, `type`, `google fonts`, `kern`
- `UIUX/컬러`는 `UIUX/디자인 시스템`으로 통합
- `AI/범용 AI`
  - 신호: `notebooklm`, `gemini`, `prompt`, `llm`, `midjourney style`, `AI`, `AI tool(s)`
- `강의/코딩연습`
  - 신호: `baekjoon`, `programmers`, `코딩테스트`, `sql 연습`
- `통계/국가통계`
  - 신호: `kosis`, `kostat`, `e-나라지표`, `통계지리정보`
- `통계/글로벌 통계`
  - 신호: `kaggle`, `uci`, `census`, `dataset`

## 테스트 시나리오

1. 북마크 바에 `📥 인박스` 생성 여부 확인(없으면 자동 생성)
2. 인박스에 다음 링크 추가
   - `https://github.com/...` (도메인 룰)
   - `https://example.com` + 제목에 `practice` 포함 (키워드 룰)
   - 규칙에 없는 임의 URL (LLM 폴백)
3. Dry-run 실행 후 리포트 확인
   - `processed`, `details[].toPath`, `classificationReason` 확인
   - `stats.serverRequested`, `stats.serverClassified`, `stats.serverFailed`, `stats.lowConfidence`, `stats.reasonCounts`로 API 분류 품질 확인
   - `server-low-confidence:<reason>` 형태로 서버 저신뢰 원인(`openai-not-configured`, `fallback` 등) 확인
   - `details[].evidence`, `details[].candidates`, `details[].serverMetadata`로 분류 근거 확인
4. 실제 실행 후 폴더 이동 결과 확인
   - `기존 3단계 폴더 정리` 실행 시 `stats.legacyCandidatesBeforeLimit`, `details[].migrationSourcePath` 확인
5. Undo 실행 후 원위치 복구 확인
6. 서버 중지 상태에서 실행
   - 미분류 항목이 `기타/검토필요`로 안전 이동되는지 확인

## 보안 설명 (개인용 수준)

- 서버는 `127.0.0.1` 바인딩으로 로컬 접근만 허용
- 서버는 `X-LOCAL-AUTH` 헤더를 `LOCAL_SHARED_TOKEN`과 검증
- 확장은 API 키를 저장/사용하지 않음 (`OPENAI_API_KEY`는 서버에만 존재)
- 확장 fetch 대상은 `http://127.0.0.1:8787/classify`로 고정
- 서버 캐시는 URL 기준 파일 캐시(JSON), TTL 30일

## 품질/안전 제약 반영

- `eval` 미사용
- 외부 스크립트 로딩 없음
- `ALLOWED_PATHS` 밖 폴더 생성/이동 금지
- 실행 중 재실행 방지 lock 처리
- 북마크 삭제(`delete`) 미사용, 모두 이동 기반 처리
- 실패 시 기본 경로 `기타/검토필요`로 폴백
- 한 번에 최대 200개 처리
