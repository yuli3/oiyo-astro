// WHY 2026-12-20: OIYO 결 디자인 규격 5·6절("마음 건강 결과", "감정일기·마음 도구")은
// 자동 광고·수동 광고를 전부 제외한다. 로케일을 뺀 경로 앞부분(/ko/depression/ -> /depression/)으로 판별.
export const NO_ADS_PREFIXES = [
  "/depression",
  "/anxiety",
  "/burnout",
  "/loneliness-test",
  "/stress-events",
  "/stress-response-test",
  "/stress-type-test",
  "/emotion-diary",
  "/breathing",
  "/journal",
  "/habit-builder",
  "/routine",
];

export function isNoAdsRoute(routeWithoutLocale = "") {
  const clean = routeWithoutLocale.replace(/^\/(?:en|ko|ja|zh|fr|es)(?=\/|$)/, "") || "/";
  return NO_ADS_PREFIXES.some((prefix) => clean === prefix || clean.startsWith(`${prefix}/`) || clean.startsWith(`${prefix}-`));
}
