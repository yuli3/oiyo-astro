# oiyo-astro · SECURITY (특이사항만)

상위 정본: `https://github.com/oiyo-net/oiyo-company-brain/blob/main/standards/SECURITY.md` (`oiyo-company-brain/standards/SECURITY.md`)
분야 델타: `oiyo-company-brain/standards/domains/website.md`

- 사주·점성술·심리 결과는 비진단·상징 해석 한계 안내를 반드시 포함
- `calculateSaju` 호출 시 경도 인자(`STANDARD_MERIDIAN_KST`) 명시 (`npm run audit:saju-longitude`)
- `public/_headers`에서 `/*` 넓은 `Cache-Control` 금지 (`npm run audit:headers-collision`)
- 세금·급여·노무 계산기는 `tools.oiyo.net` 정본으로만 연결
