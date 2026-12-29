# Today's fortune (오늘의 운세)

`/ko/fortune/today/` reads the visitor's birth date and shows today's score with four sub-scores, a 7-day flow chart, lucky items, and three cards (사주 오행, 12지신, 별자리). The reading is deterministic: the same day and profile give the same result.

## Sub-features

- Period tabs: 오늘 / 이번 주 / 이번 달 / 올해 (links).
- Profile prompt (내 정보 입력 dialog, or 나의 지도에서 입력).
- Result: 총운 and 애정·금전·직장·학업·건강운, 운세 흐름 chart with series toggles, 행운 아이템, three viewpoint cards.
- 여러 명 함께 보기: compare several birth years.

## How to get to it (user POV)

Header or home → 오늘의 운세. A visitor without a saved profile sees "생년월일이 아직 없어요".

## Driving it with verify-oiyo

`node $S drive fortune-today`

1. Assert the empty-profile prompt, click `button "내 정보 입력"`, fill `dialog "내 정보"` → `textbox "생년월일"` = 1990-05-15, click `저장`.
2. Saving renders the reading at once (no submit button). Wait for `heading "오늘의 운세"` level 2.
3. Assert date-independent facts for 1990 (庚午): `heading /사주 오행 · 금(金)/`, `heading /12지신 · 말/`, and the `img /^운세 흐름/` chart.
4. Second view: reload; the chart's accessible name (7 days of scores) must be identical.

## Gotchas

- Scores change every day; never assert a number, only that it is stable across a reload.
- With a saved profile the "운세 보기" button is gone; do not wait for it.
