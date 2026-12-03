#!/usr/bin/env node
// 인스타 릴스용 9.5초 세로 영상(1080x1920), 쇼츠 문구를 그대로 다시 쓴다 (2026-12-03, 릴스팀).
//
// 왜 따로 만드나: 11/11~12/2 릴스 22편이 모두 조회 100회 안팎, 평균 시청 2~3초였다(Buffer 지표).
// 기존 15초 영상은 첫 4초가 어두운 바탕에 글자만 있고 무음이라 첫 화면에서 넘겨졌다. 릴스판은
//   1) 0초부터 질문과 그림(또는 첫 줄)을 함께 보여 주고,
//   2) 1.2초마다 한 줄씩 새로 나타나 화면이 계속 바뀌고,
//   3) 직접 합성한 배경음(music-bed.py)을 깔고,
//   4) 9.5초로 짧게 끝나 다시 재생되기 쉽게 한다.
// 문구는 render-season-short.mjs(SHORTS)·render-og-short.mjs(EPISODES)의 것만 쓴다. 새 사실을 만들지 않는다.
// 결과는 public/videos/reels/<slug>.mp4. Buffer가 raw.githubusercontent.com 주소로 가져가므로 main에 있어야 예약할 수 있다.
//
//   NODE_PATH=$(npm root -g) node scripts/shorts/render-reel.mjs [slug...]
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { SHORTS } from "./render-season-short.mjs";
import { EPISODES } from "./render-og-short.mjs";

const { chromium } = createRequire(import.meta.url)("playwright");
const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const font = `data:font/woff2;base64,${readFileSync(join(root, "public/fonts/GowunBatang-ks-400.woff2")).toString("base64")}`;
const W = 1080, H = 1920, FPS = 30;

// 두 출처를 한 모양으로: tag, hook[], lines[], art(file url|null), cta, foot, url, bg, accent
export function reelSpec(slug) {
  const s = SHORTS[slug];
  if (s) {
    return { tag: s.tag, hook: s.hook, lines: s.lines, cta: s.cta, foot: s.foot, url: s.url, bg: s.bg, accent: s.accent,
      art: s.art ? `file://${join(root, `public/images/shorts/${s.art}-keyart.webp`)}` : null };
  }
  const e = EPISODES[slug];
  if (e) {
    return { tag: "OIYO 타임슬립", hook: e.hook, lines: [e.sub], cta: e.cta || "생일로 뽑아 보세요",
      foot: e.foot || "같은 생일은 늘 같은 결과<br>친구와 비교도 돼요", url: `oiyo.net/ko/${slug}`, bg: "#2a241d", accent: "#8a2a1e",
      art: `file://${join(root, `public/images/past-life-1426/og/${e.og}.webp`)}`, blurArt: true };
  }
  throw new Error(`unknown slug ${slug} (SHORTS·EPISODES 에 없음)`);
}

const css = (s) => `@font-face{font-family:G;src:url(${font})}*{margin:0;box-sizing:border-box;word-break:keep-all}
body{width:${W}px;height:${H}px;overflow:hidden;font-family:G,serif;color:#fff;position:relative;
background:radial-gradient(circle at 25% 15%,${s.accent}88,transparent 55%),radial-gradient(circle at 85% 80%,${s.accent}66,transparent 50%),${s.bg}}
.bg{position:absolute;inset:-60px;background-size:cover;background-position:center;filter:blur(26px) brightness(.5)}
.c{position:absolute;left:0;right:0;top:210px;bottom:330px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 64px;gap:36px}
.tag{font-size:40px;opacity:.9;letter-spacing:2px;background:#0006;padding:10px 26px;border-radius:40px}
h1{font-size:96px;line-height:1.25;font-weight:400;text-shadow:0 6px 24px #000c}
h1 b{font-weight:400;color:#fff;background:${s.accent};padding:0 18px;border-radius:14px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
img{width:900px;max-height:560px;object-fit:cover;border-radius:24px;box-shadow:0 20px 60px #000a}
ul{list-style:none;display:flex;flex-direction:column;gap:24px;width:100%}
li{background:#000a;border-left:12px solid ${s.accent};border-radius:18px;padding:28px 36px;font-size:50px;text-align:left;line-height:1.3}
li.off{visibility:hidden}
p{font-size:46px;opacity:.9;line-height:1.4}
.url{background:${s.accent};padding:26px 34px;border-radius:20px;font-size:${s.url.length > 30 ? 40 : 50}px;white-space:nowrap}`;

// 질문 마지막 줄을 강조 상자로
const hookHtml = (hook) => hook.map((l, i) => (i === hook.length - 1 ? `<b>${l}</b>` : l)).join("<br>");

function frames(s) {
  const wrap = (inner) => `<!doctype html><meta charset=utf-8><style>${css(s)}</style>${s.blurArt ? `<div class=bg style="background-image:url('${s.art}')"></div>` : ""}<div class=c>${inner}</div>`;
  const body = (shown) => `<div class=tag>${s.tag}</div><h1>${hookHtml(s.hook)}</h1>${s.art ? `<img src="${s.art}">` : ""}<ul>${s.lines
    .map((l, i) => `<li class="${i < shown ? "" : "off"}">${l}</li>`).join("")}</ul>`;
  // 그림이 있으면 0초에 그림+질문, 없으면 0초에 질문+첫 줄
  const first = s.art ? 0 : 1;
  const out = [];
  for (let k = first; k <= s.lines.length; k++) out.push(wrap(body(k)));
  out.push(wrap(`<div class=tag>${s.tag}</div><h1>${s.cta}</h1><div class=url>${s.url}</div><p>프로필 링크에서 바로 · ${s.foot}</p>`));
  return out;
}

async function render(browser, slug, idx) {
  const s = reelSpec(slug);
  const tmp = join(root, ".tmp/shorts/reels", slug);
  mkdirSync(tmp, { recursive: true });
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  const pngs = [];
  for (const [i, html] of frames(s).entries()) {
    const file = join(tmp, `f${i}.html`);
    writeFileSync(file, html);
    await page.goto("file://" + file);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(150);
    const png = join(tmp, `f${i}.png`);
    await page.screenshot({ path: png });
    pngs.push(png);
  }
  await page.close();
  // 앞 장면들: 1.2초씩(마지막 공개 장면은 길게), 끝 카드 3.5초. 합 9.5초.
  const total = 9.5, endDur = 3.5, reveal = pngs.length - 1;
  const step = 1.2;
  const durs = Array.from({ length: reveal }, (_, i) => (i < reveal - 1 ? step : total - endDur - step * (reveal - 1)));
  durs.push(endDur);
  // 첫 장면은 살짝 당겨 들어오는 움직임(1.10→1.0), 나머지는 아주 느린 확대
  const zoom = (i, d) => {
    const n = Math.round(d * FPS);
    const z = i === 0 ? `max(1.10-0.10*on/${Math.round(0.6 * FPS)},1.0)` : `min(1.0+0.0008*on,1.04)`;
    return `[${i}:v]scale=${W * 2}:${H * 2},zoompan=z='${z}':d=${n}:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=${W}x${H}:fps=${FPS},setsar=1,format=yuv420p,trim=duration=${d},settb=1/${FPS}[v${i}]`;
  };
  const last = durs.length - 1;
  // 끝 카드와 0.3초 겹치므로 그 앞 장면은 0.3초 더 길게 만든다
  const parts = durs.map((d, i) => zoom(i, i === last - 1 ? d + 0.3 : d));
  parts.push(`${durs.slice(0, last).map((_, i) => `[v${i}]`).join("")}concat=n=${last}:v=1:a=0,settb=1/${FPS}[pre]`);
  parts.push(`[pre][v${last}]xfade=transition=fade:duration=0.3:offset=${(total - endDur).toFixed(2)}[v]`);
  const wav = join(tmp, "bed.wav");
  execFileSync("python3", [join(root, "scripts/shorts/music-bed.py"), wav, "--seconds", String(total + 0.3), "--seed", String(idx + 1)]);
  mkdirSync(join(root, "public/videos/reels"), { recursive: true });
  const out = join(root, `public/videos/reels/${slug}.mp4`);
  execFileSync("ffmpeg", ["-v", "error", "-y",
    ...pngs.flatMap((p, i) => ["-loop", "1", "-t", String(durs[i] + 0.5), "-i", p]),
    "-i", wav,
    "-filter_complex", parts.join(";"), "-map", "[v]", "-map", `${pngs.length}:a`,
    "-c:v", "libx264", "-preset", "slow", "-crf", "24", "-r", String(FPS), "-pix_fmt", "yuv420p",
    "-c:a", "aac", "-b:a", "128k", "-t", String(total), "-movflags", "+faststart", out]);
  console.log(out);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const slugs = process.argv.slice(2);
  if (!slugs.length) throw new Error("slug 를 하나 이상 주세요");
  const browser = await chromium.launch();
  try { for (const [i, s] of slugs.entries()) await render(browser, s, i); } finally { await browser.close(); }
}
