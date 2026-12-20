import { describe, expect, it } from "vitest";
import { NO_ADS_PREFIXES, isNoAdsRoute } from "../../../../config/no-ads-routes.js";

describe("no-ads-routes (OIYO 결 A2)", () => {
  it("excludes all configured mental-health and diary/mind tool routes across locales", () => {
    for (const prefix of NO_ADS_PREFIXES) {
      expect(isNoAdsRoute(prefix), prefix).toBe(true);
      expect(isNoAdsRoute(`/ko${prefix}/`), `/ko${prefix}/`).toBe(true);
      expect(isNoAdsRoute(`/en${prefix}/result/`), `/en${prefix}/result/`).toBe(true);
    }
  });

  it("keeps ads enabled on general tests, home, and fortune routes", () => {
    expect(isNoAdsRoute("/")).toBe(false);
    expect(isNoAdsRoute("/ko/tests/")).toBe(false);
    expect(isNoAdsRoute("/ko/mbti-test/")).toBe(false);
    expect(isNoAdsRoute("/en/saju/calculator/")).toBe(false);
  });
});
