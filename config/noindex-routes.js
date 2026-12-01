// 사이트맵에서 빼야 하는 noindex 라우트.
//
// 왜: astro.config.mjs 의 크롤 예산 주석이 "sitemap-listed but noindex is a
// contradictory signal"이라고 못박고 있는데, 실측(2026-08-31) 결과 14개 URL이
// 사이트맵에 있으면서 동시에 noindex 였다. 색인하지 말라고 해놓고 색인하라고
// 제출하는 셈이라 크롤 예산만 쓴다.
//
// robots meta 는 각 페이지가 <Layout noindex> 로 선언하므로 여기와 두 곳에서
// 정해진다. 어긋나면 audit-sitemap-noindex-consistency 가 잡는다.
const NOINDEX_PATTERNS = [
  /^\/$/,                                  // 루트 로케일 감지 스플래시
  /^\/about\/?$/,                          // 로케일 없는 about
  /^\/[a-z]{2}\/contact\/?$/,
  // 2026-11-30: 온라인 산사는 불멍·물멍(game ember-tide 리다이렉트 도착지)을 품으면서 색인 대상이 됐다.
  // 2026-12-01: 실제 지형 스키(labs/ski)도 공유용 체험이라 색인 대상.
  /^\/[a-z]{2}\/labs\/(?!(?:sanctuary|ski)\/?$)/,
  /^\/[a-z]{2}\/profile\/relationship-comparison\/?$/,
  /^\/[a-z]{2}\/circle\/pair\/?$/,        // 두 사람 보기 — 이 브라우저의 원을 읽는 개인 화면
  /^\/[a-z]{2}\/profile\/year-2026\/?$/,  // 2026 결산 — 이 브라우저의 검사 기록을 읽는 개인 화면
];

export function isNoindexRoute(pathname) {
  return NOINDEX_PATTERNS.some((re) => re.test(pathname));
}
