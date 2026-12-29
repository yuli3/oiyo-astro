#!/usr/bin/env node
// 「환생 확률 퀴즈」 쇼츠·릴스 (2026-12-03, 쇼츠팀). 1080x1920, 약 12.5초.
// 환생 테스트(/reincarnation-country/, 2026년 oiyo.net 조회 1위)의 실제 데이터로 퀴즈를 낸다.
//   0초: 질문과 보기 3개가 같이 보인다(첫 화면에서 넘기지 않게).
//   3-2-1 뒤 정답 공개 → 숫자 한 줄 풀이와 출처 → 테스트로 가는 안내.
//   아래 330px(앱 캡션 자리)에는 글자를 두지 않는다. 배경음은 music-bed.py(직접 합성).
// 숫자는 전부 src/data/reincarnation-*.json에서 계산한다. 편마다 질문과 데이터가 다르다(틀 반복 금지).
//
//   NODE_PATH=$(npm root -g) node scripts/shorts/render-reincarnation-quiz.mjs [번호...]
// 결과: public/videos/reels/reincarnation-quiz-<n>.mp4 와 reincarnation-quiz.json(제목·설명)
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const font = `data:font/woff2;base64,${readFileSync(join(root, "public/fonts/GowunBatang-ks-400.woff2")).toString("base64")}`;
const W = 1080, H = 1920;
const data = (f) => JSON.parse(readFileSync(join(root, "src/data", f), "utf8"));

const C = data("reincarnation-countries.json");
const BY = data("reincarnation-births-by-year.json");
const total = C.countries.reduce((s, c) => s + c.births, 0);
const byIso2 = (iso) => C.countries.find((c) => c.iso2 === iso);
const ranked = [...C.countries].sort((a, b) => b.births - a.births);
const pct = (v, t, d = 1) => `${((100 * v) / t).toFixed(d)}%`;
const yearTotal = (y) => Object.values(BY.births).reduce((s, r) => s + (r[y] ?? 0), 0);
const yearOf = (iso3, y) => BY.births[iso3]?.[y] ?? 0;
const man = (n) => `${Math.round(n / 10000).toLocaleString("ko-KR")}만`;
const SRC_NOW = "출처: UN 세계인구전망 2024, 2024년 신생아 수";
const SRC_YEARS = "출처: UN 세계인구전망 2024 (2050년은 전망)";

function quizzes() {
  const india = byIso2("IN"), kr = byIso2("KR");
  const krRank = ranked.indexOf(kr) + 1;
  const cont = {};
  for (const c of C.countries) cont[c.continent] = (cont[c.continent] ?? 0) + c.births;
  const t2050 = yearTotal("2050");
  const top2050 = Object.entries(BY.births).map(([k, r]) => [k, r["2050"] ?? 0]).sort((a, b) => b[1] - a[1]);
  const kr1950 = yearOf("KOR", "1950"), krNow = kr.births;
  return [
    { q: "지금 다시 태어나면<br>가장 확률 높은 나라는?", opts: ["중국", "인도", "미국"], ans: 1,
      big: pct(india.births, total), why: `신생아 ${Math.round(total / india.births)}명 중 1명은 인도에서 태어나요. 중국은 ${pct(byIso2("CN").births, total)}`, src: SRC_NOW },
    { q: "한국에서 다시 태어날<br>확률은?", opts: ["100명 중 1명", `${Math.round(total / kr.births)}명 중 1명`, "2,000명 중 1명"], ans: 1,
      big: pct(kr.births, total, 2), why: `217개 나라 중 ${krRank}위예요. 한 해 신생아 약 ${man(kr.births)} 명`, src: SRC_NOW },
    { q: "다시 태어나면<br>아프리카일 확률은?", opts: ["약 10%", "약 20%", "약 35%"], ans: 2,
      big: pct(cont.africa, total), why: `아시아 ${pct(cont.asia, total)}, 유럽은 ${pct(cont.europe, total)}뿐이에요`, src: SRC_NOW },
    { q: "2050년, 신생아가<br>두 번째로 많은 나라는?", opts: ["중국", "나이지리아", "미국"], ans: 1,
      big: pct(top2050[1][1], t2050), why: `1위는 여전히 인도. 중국은 ${pct(yearOf("CHN", "2050"), t2050)}로 4위 전망`, src: SRC_YEARS },
    { q: "1950년보다 지금<br>한국 아기는 몇 명?", opts: ["비슷해요", "절반쯤", "3분의 1쯤"], ans: 2,
      big: `${man(kr1950)} → ${man(krNow)}`, why: `한 해 신생아가 1950년의 ${Math.round((100 * krNow) / kr1950)}%예요. 2050년엔 약 ${man(yearOf("KOR", "2050"))} 전망`, src: SRC_YEARS },
  ];
}

const css = `@font-face{font-family:G;src:url(${font})}*{margin:0;box-sizing:border-box;word-break:keep-all}
body{width:${W}px;height:${H}px;overflow:hidden;font-family:G,serif;color:#fff;
background:radial-gradient(circle at 20% 12%,#3b6fd888,transparent 55%),radial-gradient(circle at 85% 75%,#c0478a66,transparent 50%),#141a33}
.c{position:absolute;left:0;right:0;top:260px;bottom:330px;display:flex;flex-direction:column;align-items:center;padding:0 70px;gap:34px;text-align:center}
.tag{font-size:40px;background:#0007;padding:10px 28px;border-radius:40px;letter-spacing:1px}
h1{font-size:92px;line-height:1.22;font-weight:400;text-shadow:0 6px 24px #000c}
.globe{font-size:120px;line-height:1}
ol{list-style:none;width:100%;display:flex;flex-direction:column;gap:22px}
li{font-size:56px;background:#ffffff14;border:4px solid #ffffff44;border-radius:24px;padding:24px 34px;text-align:left;display:flex;gap:24px;align-items:center}
li i{font-style:normal;width:64px;height:64px;border-radius:50%;background:#ffffff33;display:inline-flex;align-items:center;justify-content:center;font-size:40px;flex:none}
li.ok{background:#2fbf71;border-color:#fff;transform:scale(1.04)}
li.no{opacity:.35}
.count{font-size:150px;line-height:1;color:#ffd54a;text-shadow:0 6px 30px #000}
.big{font-size:120px;color:#ffd54a;line-height:1.1;text-shadow:0 6px 30px #000}
.why{font-size:48px;line-height:1.4;background:#0008;border-radius:22px;padding:24px 30px}
.src{font-size:32px;opacity:.75}
.url{background:#3b6fd8;padding:28px 36px;border-radius:20px;font-size:46px}
.endq{font-size:100px;line-height:1.25;text-shadow:0 6px 24px #000c}`;

function frame(z, n, st) {
  const lis = z.opts.map((o, i) => `<li class="${st.reveal ? (i === z.ans ? "ok" : "no") : ""}"><i>${i + 1}</i>${o}</li>`).join("");
  let tail = "";
  if (st.count) tail = `<div class="count">${st.count}</div>`;
  if (st.reveal) tail = `<div class="big">${z.big}</div>`;
  if (st.why) tail += `<div class="why">${z.why}</div><div class="src">${z.src}</div>`;
  if (st.end) tail = `<div style="height:160px"></div><div class="endq">내 다음 생은<br>어느 나라?</div><div class="why">217개 나라 중 하나를 뽑아 보세요</div><div class="url">oiyo.net/ko/reincarnation-country</div>`;
  return `<style>${css}</style><div class="c"><div class="tag">환생 확률 퀴즈 #${n}</div>
    ${st.end ? "" : `<h1>${z.q}</h1><ol>${lis}</ol>`}${tail}</div>`;
}

const STEPS = [
  [{}, 1.6], [{ count: 3 }, 0.8], [{ count: 2 }, 0.8], [{ count: 1 }, 0.8],
  [{ reveal: true }, 2.2], [{ reveal: true, why: true }, 3.6], [{ end: true }, 2.4],
];

const only = process.argv.slice(2).map(Number);
const outDir = join(root, "public/videos/reels");
mkdirSync(outDir, { recursive: true });
const work = join(tmpdir(), "reincarnation-quiz");
mkdirSync(work, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H } });
const meta = [];
for (const [i, z] of quizzes().entries()) {
  const n = i + 1;
  if (only.length && !only.includes(n)) continue;
  const list = [];
  let t = 0;
  for (const [k, [st, sec]] of STEPS.entries()) {
    await page.setContent(`<!doctype html><meta charset="utf-8"><body>${frame(z, n, st)}</body>`);
    await page.evaluate(() => document.fonts.ready);
    const png = join(work, `${n}-${k}.png`);
    await page.screenshot({ path: png });
    list.push(`file '${png}'`, `duration ${sec}`);
    t += sec;
  }
  list.push(list.at(-2));
  writeFileSync(join(work, `${n}.txt`), list.join("\n"));
  const wav = join(work, `${n}.wav`);
  execFileSync("python3", [join(root, "scripts/shorts/music-bed.py"), wav, "--seconds", String(t + 0.3), "--seed", String(20 + n)]);
  const out = join(outDir, `reincarnation-quiz-${n}.mp4`);
  execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", join(work, `${n}.txt`), "-i", wav,
    "-vf", "fps=30,format=yuv420p", "-c:v", "libx264", "-preset", "slow", "-crf", "24", "-t", String(t),
    "-af", "loudnorm=I=-15:TP=-1.5:LRA=7", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", out]);
  const plainQ = z.q.replace(/<br>/g, " ");
  meta.push({ n, file: `reincarnation-quiz-${n}.mp4`, seconds: t, question: plainQ, answer: z.opts[z.ans],
    title: `${plainQ} 환생 확률 퀴즈 #${n} #shorts`,
    description: `정답: ${z.opts[z.ans]} (${z.big.replace(/<[^>]+>/g, "")})\n${z.why}\n${z.src}\n\n내 다음 생 나라 뽑기: https://oiyo.net/ko/reincarnation-country/\n배경음: 직접 합성한 원곡\n#환생 #퀴즈 #세계인구 #오이요` });
  console.log("✓", out, t.toFixed(1), "s");
}
await browser.close();
writeFileSync(join(root, "scripts/shorts/reincarnation-quiz.json"), JSON.stringify(meta, null, 2) + "\n");
