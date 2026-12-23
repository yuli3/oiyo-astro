#!/usr/bin/env node
// 「오늘의 기운」 채널 2027년 1월 편 13개(띠 8 · 오늘의 질문 3 · 절기 2) 세로 쇼츠(1080x1920) (2026-12-23).
// 기획 원본: company-brain projects/social/plans/series-plan-2027Q1.json (GI-TTI·GI-Q·GI-JEOLGI, slug 그대로).
// 띠 원고는 zodiac-2027-copy.mjs, 절기 사실은 calendar-2027.ts·explainers jeolgi-daehan 과 같다.
// 배경음은 music-bed.py(직접 합성). 게시는 하지 않는다. 결과: <출력폴더>/<slug>.mp4 + metadata.json
//
//   node scripts/shorts/render-giun-2027-01.mjs <출력폴더> [slug...]
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { YEAR, ZODIAC_2027 } from "../../src/lib/fortune/zodiac-2027-copy.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const outDir = resolve(process.argv[2] ?? join(root, ".tmp/shorts/giun-2027-01"));
const only = process.argv.slice(3);
const font = `data:font/woff2;base64,${readFileSync(join(root, "public/fonts/GowunBatang-ks-400.woff2")).toString("base64")}`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const ACCENT = { good: "#f2b84b", self: "#ff7a59", move: "#7cc6ff", careful: "#c9a7ff", steady: "#9fe3b5" };
const BRAND = "오늘의 기운";

// 띠 8편: 기획 slug → zodiac id (양띠 slug 는 sheep, 원고 id 는 goat).
const TTI = { rat: "rat", ox: "ox", tiger: "tiger", rabbit: "rabbit", dragon: "dragon", snake: "snake", horse: "horse", sheep: "goat" };
const ttiEpisodes = Object.entries(TTI).map(([slug, id]) => {
  const z = ZODIAC_2027.find((x) => x.id === id);
  const a = ACCENT[z.mood];
  return {
    slug: `gi-tti-${slug}-2027`, accent: a,
    title: `${z.name}띠, 2027년 한 단어는?`,
    foot: "띠만 보는 전통 상징 해석이에요. 1~2월생은 입춘(2월 4일 무렵) 전이면 앞 띠예요.",
    scenes: [
      [3, `<p class="eyebrow">${YEAR.label} · ${YEAR.hanja}</p><h1>${esc(z.name)}띠,<br/>올해 한 단어는?</h1><p class="big" style="color:${a}">${esc(z.hanja)}</p><p class="small">${esc(z.years)}년생</p>`],
      [3.5, `<p class="eyebrow">한 단어</p><p class="word" style="color:${a}">${esc(z.tag)}</p><h2>${esc(z.hook)}</h2>`],
      [6, z.body.map((b) => `<p class="body">${esc(b)}</p>`).join("")],
      [4.5, `<p class="eyebrow">올해 한 줄</p><h2 class="tip">${esc(z.tip)}</h2>`],
      [3.5, `<h2>내 생일로 보면<br/>더 자세해요</h2><p class="body">띠는 태어난 해 하나만 봐요.</p><p class="url" style="color:${a}">oiyo.net 신년운세</p>`],
    ],
    text: `${YEAR.label}(${YEAR.hanja}), ${z.name}띠(${z.years}년생)의 한 단어는 「${z.tag}」. ${z.hook}. ${z.body.join(" ")} 올해 한 줄: ${z.tip}\n띠만 보는 전통 상징 해석이에요. 생년월일로 보는 신년운세는 oiyo.net 에서.`,
    url: `https://oiyo.net/ko/chinese-zodiac/${id}/`,
    tags: `#${z.name}띠 #2027운세 #정미년 #띠별운세 #오늘의기운`,
  };
});

// 오늘의 질문 하나 3편: 세 갈래 중 하나 고르기 → 고른 것별 한 줄. 재미로 하는 심리 놀이(진단 아님).
const Q = [
  { slug: "gi-q-01", q: "새해 첫 아침,<br/>창문을 열면 보이는 건?", accent: "#f2b84b",
    opts: [["A", "눈 덮인 먼 산", "멀리 보는 사람. 올해 큰 그림을 먼저 그리면 마음이 편해져요."],
           ["B", "막 떠오른 붉은 해", "시작이 힘인 사람. 첫 2주에 하나만 시작해 보세요."],
           ["C", "김 서린 찻잔", "곁을 챙기는 사람. 가까운 사람과의 약속이 올해의 연료예요."]] },
  { slug: "gi-q-02", q: "가방에 딱 하나만<br/>더 넣을 수 있다면?", accent: "#7cc6ff",
    opts: [["A", "작은 노트", "정리하는 사람. 적어 두면 걱정이 절반으로 줄어요."],
           ["B", "좋아하는 간식", "나를 달래는 사람. 오늘은 쉬는 것도 일이에요."],
           ["C", "접이식 우산", "미리 챙기는 사람. 그 준비성 덕분에 누군가 도움을 받아요."]] },
  { slug: "gi-q-03", q: "1월이 끝나기 전<br/>꼭 하고 싶은 건?", accent: "#9fe3b5",
    opts: [["A", "방 정리", "비우는 사람. 하나 버리면 하나가 들어올 자리가 생겨요."],
           ["B", "짧은 여행", "움직이는 사람. 낯선 길에서 답이 먼저 보여요."],
           ["C", "보고 싶던 사람 만나기", "잇는 사람. 먼저 건넨 연락이 오래 남아요."]] },
];
const qEpisodes = Q.map((e, n) => ({
  slug: e.slug, accent: e.accent, title: `오늘의 질문 하나 #${n + 1}`,
  foot: "재미로 하는 고르기 놀이예요. 성격 검사나 진단이 아니에요.",
  scenes: [
    [5, `<p class="eyebrow">오늘의 질문 하나 #${n + 1}</p><h2 class="q">${e.q}</h2>${e.opts.map(([k, t]) => `<p class="opt"><b style="color:${e.accent}">${k}</b> ${esc(t)}</p>`).join("")}<p class="small">마음속으로 하나 골라 보세요</p>`],
    ...e.opts.map(([k, t, r]) => [3.6, `<p class="eyebrow">${k}를 골랐다면</p><p class="word" style="color:${e.accent};font-size:100px">${esc(t)}</p><h2>${esc(r)}</h2>`]),
    [3, `<h2>당신은 몇 번?</h2><p class="body">댓글로 A·B·C 남겨 주세요.</p><p class="url" style="color:${e.accent}">${BRAND}</p>`],
  ],
  text: `오늘의 질문 하나 #${n + 1}: ${e.q.replace("<br/>", " ")}\n${e.opts.map(([k, t, r]) => `${k} ${t} — ${r}`).join("\n")}\n재미로 하는 고르기 놀이예요. 댓글로 A·B·C 남겨 주세요.`,
  url: "https://oiyo.net/ko/fortune/",
  tags: "#오늘의질문 #심리테스트 #오늘의기운 #고르기",
}));

// 절기 2편: 날짜·시각은 calendar-2027.ts(한국천문연구원 계산식)와 같다.
const J = [
  { slug: "gi-jeolgi-sohan", name: "소한", hanja: "小寒", date: "1월 5일", time: "23:10", accent: "#7cc6ff", page: "https://oiyo.net/ko/jeolgi/",
    title: "소한, 가장 추운 날의 물 기운",
    fact: ["이름은 '작은 추위'지만, 한반도에서는 대한보다 소한 무렵이 더 추운 해가 많아요.", "\"대한이 소한 집에 가서 얼어 죽는다\"는 속담이 그 말이에요."],
    ohaeng: "겨울은 물(水)의 계절. 물은 낮은 곳에 고여 힘을 모아요.", tip: "새로 벌이기보다 채우고 쉬는 날로 쓰세요." },
  { slug: "gi-jeolgi-daehan", name: "대한", hanja: "大寒", date: "1월 20일", time: "16:30", accent: "#c9a7ff", page: "https://oiyo.net/ko/jeolgi/daehan/",
    title: "대한, 겨울 끝의 기운",
    fact: ["대한은 24절기의 마지막이에요.", "다음 절기가 입춘이라, 절기의 한 바퀴가 여기서 끝나고 다시 시작돼요."],
    ohaeng: "깊어진 물 기운이 봄의 나무(木) 기운으로 넘어가기 직전이에요.", tip: "끝낼 일 하나를 골라 이번 주에 마무리하세요." },
];
const jEpisodes = J.map((e) => ({
  slug: e.slug, accent: e.accent, title: e.title,
  foot: "절입 시각은 한국천문연구원 기준 계산이에요. 오행 풀이는 전통 상징 해석이에요.",
  scenes: [
    [3, `<p class="eyebrow">2027 · 24절기</p><h1>${esc(e.name)}</h1><p class="big" style="color:${e.accent};font-size:200px">${esc(e.hanja)}</p><p class="small">${esc(e.date)} ${esc(e.time)} 들어요</p>`],
    [6, e.fact.map((f) => `<p class="body">${esc(f)}</p>`).join("")],
    [5, `<p class="eyebrow">오늘의 기운</p><h2>${esc(e.ohaeng)}</h2>`],
    [4, `<p class="eyebrow">이날 한 줄</p><h2 class="tip">${esc(e.tip)}</h2>`],
    [3, `<h2>내 사주로 보면<br/>더 자세해요</h2><p class="url" style="color:${e.accent}">oiyo.net</p>`],
  ],
  text: `${e.name}(${e.hanja}), 2027년 ${e.date} ${e.time}(KST)에 들어요. ${e.fact.join(" ")}\n${e.ohaeng} ${e.tip}\n절입 시각은 한국천문연구원 기준 계산, 오행 풀이는 전통 상징 해석이에요.`,
  url: e.page,
  tags: `#${e.name} #24절기 #절기 #오늘의기운 #겨울`,
}));

export const EPISODES = [...ttiEpisodes, ...qEpisodes, ...jEpisodes];

function html(ep, body) {
  return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><style>
  @font-face { font-family: Gowun; src: url(${font}) format("woff2"); }
  html,body { margin:0; width:1080px; height:1920px; overflow:hidden; }
  body { font-family: Gowun, serif; color:#fbf4ea; display:flex; flex-direction:column; justify-content:center; padding:0 110px; box-sizing:border-box;
    background: radial-gradient(circle at 50% 16%, color-mix(in srgb, ${ep.accent} 35%, #2a1640) 0%, #24133a 46%, #0f0a1c 100%); }
  .brand { position:absolute; top:130px; left:110px; font-size:40px; letter-spacing:.06em; color:${ep.accent}; }
  .eyebrow { font-size:46px; opacity:.85; margin:0 0 36px; }
  h1 { font-size:128px; margin:0; line-height:1.15; word-break:keep-all; }
  h2 { font-size:84px; line-height:1.32; margin:0 0 44px; word-break:keep-all; text-wrap:balance; }
  h2.q { font-size:92px; }
  .tip { font-size:96px; }
  .big { font-size:280px; margin:24px 0 0; line-height:1; }
  .word { font-size:190px; margin:0 0 40px; line-height:1.05; word-break:keep-all; }
  .small { font-size:48px; opacity:.8; margin-top:36px; }
  .body { font-size:58px; line-height:1.6; margin:0 0 30px; opacity:.93; word-break:keep-all; }
  .opt { font-size:66px; margin:0 0 26px; } .opt b { display:inline-block; width:80px; }
  .url { font-size:72px; margin-top:50px; }
  .foot { position:absolute; left:110px; right:110px; bottom:380px; font-size:32px; opacity:.55; line-height:1.5; word-break:keep-all; }
  </style></head><body><div class="brand">${BRAND}</div>${body}<p class="foot">${esc(ep.foot)}</p></body></html>`;
}

const { chromium } = createRequire(import.meta.url)("playwright");
mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
const metas = [];
for (const [i, ep] of EPISODES.entries()) {
  if (only.length && !only.includes(ep.slug)) continue;
  const dir = join(outDir, ep.slug);
  mkdirSync(dir, { recursive: true });
  const list = [];
  let total = 0;
  for (const [j, [sec, body]] of ep.scenes.entries()) {
    await page.setContent(html(ep, body));
    await page.evaluate(() => document.fonts.ready);
    const png = join(dir, `s${j}.png`);
    await page.screenshot({ path: png });
    list.push(`file '${png}'`, `duration ${sec}`);
    total += sec;
  }
  list.push(list.at(-2));
  writeFileSync(join(dir, "list.txt"), list.join("\n"));
  const wav = join(dir, "bed.wav");
  execFileSync("python3", [join(root, "scripts/shorts/music-bed.py"), wav, "--seconds", String(total + 0.3), "--seed", String(40 + i)]);
  const out = join(outDir, `${ep.slug}.mp4`);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", join(dir, "list.txt"), "-i", wav,
    "-vf", "fps=30,format=yuv420p", "-c:v", "libx264", "-preset", "veryfast", "-crf", "22",
    "-af", "afade=t=out:st=" + (total - 1.2).toFixed(2) + ":d=1.2,loudnorm=I=-16:TP=-1.5", "-c:a", "aac", "-b:a", "128k",
    "-t", String(total), "-movflags", "+faststart", out]);
  metas.push({ slug: ep.slug, title: ep.title, text: ep.text, url: ep.url, tags: ep.tags, seconds: total });
  console.log("✓", out);
}
await browser.close();
writeFileSync(join(outDir, "metadata.json"), JSON.stringify(metas, null, 2) + "\n");
