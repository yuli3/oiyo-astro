# OIYO 작업 규칙

시작·안전·승인 계약은 `/Users/seuncho/coding/AGENTS.md`, 현재 업무·인계는 `/Users/seuncho/coding/company-brain/projects/company-brain/ai-start.md`의 Sheets·Calendar 계약을 따른다.

## 실행면

- 심리·자기이해·명리/상징 해석과 Life Coordinator 실행면을 다룬다. 행동 우선 화면에 결과 이해를 돕는 읽을거리를 결합할 수 있다. 형식만으로 설명을 다른 도메인으로 옮기지 않는다.
- visible prose, 적절한 FAQ, 실제 본문과 맞는 JSON-LD, 관련 도구/읽기 링크를 제공한다. RelatedTools와 교차 사이트 링크는 실제 살아 있는 정본에만 연결한다.
- 활성 로케일 ko/en/ja/zh/fr/es를 유지한다. YMYL·상징 해석은 적절한 한계·비진단 안내를 포함하고 canonical/로케일 가정을 검증한다.
- 테스트 질문 UI를 생성·이관·검토·출시하기 전 `/Users/seuncho/coding/company-brain/AI-Sessions/wiki/design/questionnaire-family-contract.md`를 읽는다. step/matrix/screening/dedicated tool을 분류하고 승인된 engine cohort 하나씩 출시한다.
- 화면을 만들거나 고칠 때는 company-brain `projects/oiyo-ecosystem/design/apple-design-system.md`를 따른다(세운 2027-01-02, 오이요 결을 대체). 색은 `src/styles/oiyo-theme.css`의 값만 쓰고 그 파일은 손으로 고치지 않는다(`npm run audit:theme`). 카드 안에 카드 금지, 광고는 A1~A4 자리만. (`npm run audit:nested-cards` 래칫 통과 필수)

- Code comments: non-obvious branches / security / frozen formulas / intentional bypasses → comment WHY + date or decision link (see root `AGENTS.md`). Do not restate the next line.

## 검증

- 빌드 후 내부 링크·hreflang 짝 검사: `npm run audit:links` (기존 `scripts/link-audit.py` 확장), 검사기 시험: `npm run test:links`. 외부 사이트와 브라우저에서만 생기는 링크는 검사하지 않는다.

- **shadcn lint(2026-10-06 세운 결정, 모든 에이전트 공통)**: 규칙의 정본은 `eslint.config.mjs`이고 기계가 강제한다. `npm ci`를 하면 `.githooks/pre-commit`이 켜져 커밋할 때 바뀐 `src` 파일을 검사하고, CI `lint:shadcn`이 다시 막는다. 위반은 테마 토큰·컴포넌트 variant로 고친다. 기준선(`eslint-suppressions.json`)을 `--suppress-*`로 늘리거나 `OIYO_SKIP_HOOKS=1`로 훅을 건너뛰어 통과시키지 않는다. 기존 위반을 고쳤으면 `npm run lint:shadcn:prune`.
- `npm run type-check`(전체, CI 차단 게이트), `npm run audit:questionnaire`, `npm run audit:mystic-seo`, `npm run test -- --run`, `npm run build` 후 `npm run audit:content-depth-baseline`.
- 검사 컴포넌트를 만들거나 고치면 `npm run audit:test-funnel-events`를 함께 돌린다. `test_completed`를 발화하는 문항형 검사에 `test_started`가 없으면 실패한다 — 2026-08-31 GA4 실측에서 완료 204건 대비 시작 14건이 나와 완주율의 분모가 없던 것이 원인이다. 계산기(`src/components/tools`)는 대상이 아니다: 계약상 `test_started`는 "첫 문항 응답"이라 입력→계산 화면엔 대응하는 순간이 없다.
- 링크·내비게이션을 건드리면 `npm run audit:internal-link-slashes`를 함께 돌린다. 내부 링크는 서빙 형태(트레일링 슬래시)로 낸다 — `localePath()`나 `withTrailingSlash()`를 쓰고 308 리다이렉트에 의존하지 않는다. 네이버 Yeti는 리다이렉트된 페이지를 수집제한으로 분류해 목표를 색인하지 않는다(2026-08-30 서치어드바이저: 색인 0 / 수집제한 21 전부 리다이렉션). 래칫이므로 CEILING은 개선 때 낮추고 통과시키려고 올리지 않는다.
- 페이지·레이아웃·사이트맵 필터를 건드리면 `npm run audit:sitemap-noindex`와 `npm run audit:single-h1`을 함께 돌린다(둘 다 빌드 후). 전자는 astro.config.mjs가 요구하는 lockstep을 강제한다 — 사이트맵에 올린 URL이 noindex면 모순 신호이고 크롤 예산만 쓴다(2026-08-31 실측 14건). 후자는 색인 대상 페이지의 h1을 정확히 1개로 강제한다(h1 없음도 중복만큼 나쁘다). noindex 라우트는 `config/noindex-routes.js`가 정본이다.
- `/tests` 허브나 `src/data/test-question-lanes.ts`를 건드리면 `npm run audit:tests-question-ia`를 함께 돌린다. 이 허브는 2026-09-01 여섯 분류(척도 중심)에서 네 질문 분류로 재편했고, 재편은 두 방향으로 미끄러진다 — 새 검사를 추가하며 lane 매핑을 빠뜨리면 그 검사가 허브에서 조용히 사라지고(빌드는 통과한다), 운세 실행면을 다시 넣으면 허브 역할 분리가 되돌아간다. 운세·사주·타로·띠·별자리의 canonical route는 그대로 살아 있으며 허브에서만 내린 것이다.
- 온톨로지 개념 절(`src/data/ontology-concepts.ts`)이나 `/ontology` index를 건드리면 `npm run audit:ontology-concepts`를 함께 돌린다. 아카식 PRD 수용 기준을 강제한다 — 역사·신앙·현대 세 해석 층이 **함께** 보일 것(하나가 빠지면 남은 층이 사실처럼 읽힌다), 프로필 입력 없이 정적으로 읽힐 것, wiki canonical로 역추적될 것, 단정형·진단형 문구가 없을 것. 개념은 좌표가 아니므로 lane에 섞지 않는다.
- `public/_headers`를 건드리면 `npm run audit:headers-collision`을 함께 돌린다. **Cloudflare Pages는 매칭되는 규칙을 전부 적용하고 같은 헤더를 이어 붙인다**(교체가 아니다). 넓은 규칙(`/*`)에 Cache-Control을 두면 자산별 정책과 충돌해 `max-age`가 두 개인 헤더가 나가고, RFC 9111이 반복 지시어 처리를 구현에 맡기므로 실효 정책이 모호해진다. 2026-09-01에 실제로 그 상태였고 해시 자산의 1년 불변 캐시가 무효화돼 있었다. 캐시 정책은 좁은 경로에만 건다.
- 사주 엔진(`src/lib/ontology/saju/`)을 건드리면 `npm run audit:saju-longitude`를 함께 돌린다. `calculateSaju`의 경도 인자를 생략하면 기본값 `STANDARD_MERIDIAN_KST`(표준시)가 적용되는데, 생략한 호출부가 있으면 정책을 바꿀 때 어디가 영향받는지 알 수 없다. 2026-09-01 이전에 실제로 두 곳이 생략해 같은 생년월일시가 진입 경로에 따라 다른 시주를 냈다. 표준시를 쓰겠다는 뜻이면 상수를 명시한다. 정책 근거는 company-brain `saju-engine-unification-policy-2026-09-01.md`.
- 다국어 메시지(`src/i18n/messages/**`)·해석 문구를 건드리면 `npm run audit:i18n-quality`를 함께 돌린다. 키 정합성만 통과하면 사주 오역(목재·잔액 조언·천상의 줄기), 달 위상 오역(왁싱·ワックスがけ·Depilación·Fartage), 보간 깨짐(`{점수}`/`{tipo}`/`{wing}` 누락), 일본어 내 한글 혼입이 그대로 배포된다(2026-12-28 실측 감사). 한국어 기본 어조는 해요체(법적 고지 제외), `akashic` 모듈 컨셉은 6개 언어 모두 "통합 아카이브" 계열로 통일한다. 정책·7영역 100점 채점표(방문·재방문해야만 하는 이유 `must_visit_value` 포함) 정본은 `config/i18n-quality-policy.json`, A/B 비교는 `npm run eval:i18n-ab -- --a <기준dir> --b <후보dir> [--rubric <scores.json>]`, 채널별 채점표 템플릿은 `npm run eval:i18n-ab -- --emit-rubric-template --channel site|social|game|tool`, 평가기 자체 테스트는 `npm run test:i18n-quality`.
- depth baseline은 bare 페이지와 외국어 경로의 한국어 누출 재증가를 막는다. 기존 수치를 일괄 수정할 의무가 아니라 ratchet이다. 위반을 통과시키기 위해 ceiling을 올리지 않고 개선 때 낮춘다.
- route/topic 변경은 company-brain의 route-ownership.json·contracts/knowledge/topics.json을 갱신하고 루트에서 `python3 company-brain/scripts/oiyo-ecosystem/audit-route-ownership.py`를 실행한다.
- 구조·로케일·YMYL 안내·관련 링크와 실제 검증 결과를 확인한 뒤 완료를 기록한다. 실행 명령은 package.json을 기준으로 한다.
