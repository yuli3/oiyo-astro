# Birth sky (태어난 순간의 해와 달)

`/ko/birth-sky/` draws the Earth, Moon and Sun as they stood at the visitor's birth moment and place, in 3D, with the sun's solar term and sign and the moon's phase. The birth date, time and city typed here are saved to the visitor's profile, so the saju calculator opens already filled in.

## Sub-features

- Birth form: date, time (or "시각을 몰라요" = noon), city select (35 cities).
- 3D scene with three tabs: 우주에서 / 내 자리에서 달 / 내 자리에서 해.
- Sun card (direction, altitude, 절기, 태양 별자리) and Moon card (phase, distance, 달 별자리).
- 360° horizon figure and 공유 카드 만들기.
- 사주와 이어 보기: link to the saju calculator with the same birth data.

## How to get to it (user POV)

Home or the saju calculator's 관련 도구 → 태어난 순간의 해와 달. Before input it shows the sky of "now".

## Driving it with verify-oiyo

`node $S drive birth-sky`

1. Fill `textbox "태어난 날"` = 1990-05-15, `textbox "태어난 시각"` = 14:30, `combobox "태어난 곳"` = 서울.
2. Click `button "그 순간의 우주 보기"`; wait for the caption `1990년 5월 15일 14:30 · 서울`.
3. Assert `img "태어난 순간 지구·달·해 3D 장면"`, `절기 입하`, `태양 별자리 ♉ 황소자리`.
4. Second view: click `link "사주 계산기로 가기"`; the saju page's ARIA snapshot shows `생년월일 내 정보·1990-05-15`, `태어난 시각 내 정보·14:30` and the 출생지 button `서울`.

## Gotchas

- The draw button stays disabled until a birth date is typed.
- On the saju page the label and value are separate text nodes; match the ARIA snapshot, not `getByText`.
- WebGL runs headless in Chromium; the 3D image is asserted by its accessible name, not by pixels.
