#!/usr/bin/env node
// 막연한 한국어 문장 찾기 (보고용).
// 「불의 기운이 차오르고 있어요」처럼 무엇을·언제 할지 없이 기운·에너지·흐름만 말하는 문장을 찾는다.
// 기준: 오늘 생길 만한 상황 + 할 수 있는 행동 한 가지 (예: 「오늘은 말이 급해지기 쉬워요. 답장은 10분 뒤에 보내세요」).
// 사용: node scripts/check-vague-korean.mjs [경로...] [--list] [--max N]
//   --list   걸린 문장을 모두 출력
//   --max N  걸린 문장이 N개를 넘으면 실패 (늘어나지 않게 막을 때)
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ABS = /(기운|에너지|운기|흐름|파동|우주|별들?이|행운|좋은 일|나쁜 일|운이|운세가)/;
const VAGUE = /(감돌|흐르|흐릅|차오르|솟|넘치|넘칩|깃들|찾아오|찾아옵|함께하|함께합|열리|열립|빛나|빛납|가득|충만|상승|하락|강해지|약해지|풍성)/;
const ADVICE = /((신중하게|신중히)[가-힣 ]{0,12}(세요|십시오)|자신감을 갖|긍정적인 에너지|긍정 에너지|마음을 열어|충전의 시간|(에너지를|기운을|에너지|기운) ?(모으|모아|펼치|아끼|아껴|충전|끌어당|발산|표현하)|(풍요|우주|통합된|원시)의? 에너지|조심하세요|주의하세요|좋은 결과를 기대|기회를 잡으|행운을 (부르|불러)|현명한 날|흐름을 타 보|흐름에 맡기)/;
// 「에너지가 넘치는 아이」처럼 흔히 쓰는 말은 빼고, 장면이 안 그려지는 짝만 본다.
const PLAIN_ENERGY = /에너지(가|를)? ?(넘치|넘칩|가득)/;
const CONCRETE = /([0-9０-９]|오전|오후|점심|저녁|아침|밤|자기 전|분 |분간|시간|퇴근|출근|메시지|문자|전화|답장|메일|회의|약속|산책|커피|목록|적어|메모|정리|미루|보내|끄고|걷|일찍|한 가지|하나만|한 줄|이름|통화|장보|청소|운동|계단|물 한|창문|휴대폰|카톡|일정|달력|지갑|영수증|부탁|거절|사과|칭찬|인사)/;
const OTHER_LOCALE = /[\\/](en|ja|zh|fr|es)[\\/]/;
const CODE_EXT = /\.(ts|tsx|astro|json|js|mjs)$/;
const TEXT_EXT = /\.(md|mdx|txt)$/;
const LITERAL = /(["'`])((?:\\.|(?!\1).)*?[가-힣](?:\\.|(?!\1).)*?)\1/g;

export function isVague(sentence) {
  const abstract = ABS.test(sentence) && VAGUE.test(sentence) && !onlyPlainEnergy(sentence);
  const advice = ADVICE.test(sentence);
  return (abstract || advice) && !CONCRETE.test(sentence);
}

function onlyPlainEnergy(s) {
  if (!PLAIN_ENERGY.test(s)) return false;
  const rest = s.replace(new RegExp(PLAIN_ENERGY.source, "g"), "");
  return !(ABS.test(rest) && VAGUE.test(rest));
}

function* sentences(text) {
  for (const raw of text.split(/(?<=[.!?。])\s+|\n/)) {
    const s = raw.trim();
    if ((s.match(/[가-힣]/g) ?? []).length >= 6) yield s;
  }
}

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name.startsWith(".")) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* walk(p);
    else yield p;
  }
}

function scan(roots) {
  const hits = [];
  for (const root of roots) {
    for (const p of walk(root)) {
      if (OTHER_LOCALE.test(p)) continue;
      const code = CODE_EXT.test(p);
      if (!code && !TEXT_EXT.test(p)) continue;
      const text = readFileSync(p, "utf8");
      const chunks = code ? [...text.matchAll(LITERAL)].map((m) => m[2]) : [text];
      for (const chunk of chunks) for (const s of sentences(chunk)) if (isVague(s)) hits.push({ file: p, sentence: s });
    }
  }
  return hits;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const list = args.includes("--list");
  const maxIdx = args.indexOf("--max");
  const max = maxIdx >= 0 ? Number(args[maxIdx + 1]) : null;
  const roots = args.filter((a, i) => !a.startsWith("--") && i !== maxIdx + 1);
  const hits = scan(roots.length ? roots : ["src"]);
  const byFile = new Map();
  for (const h of hits) byFile.set(h.file, (byFile.get(h.file) ?? 0) + 1);
  console.log(`막연한 한국어 문장: ${hits.length}개 (${byFile.size}개 파일)`);
  for (const [f, n] of [...byFile].sort((a, b) => b[1] - a[1]).slice(0, 20)) console.log(`  ${n}\t${f}`);
  if (list) for (const h of hits) console.log(`${h.file}\t${h.sentence}`);
  if (max !== null && hits.length > max) {
    console.error(`기준 ${max}개를 넘었습니다. 상황과 할 일이 보이게 고쳐 주세요.`);
    process.exit(1);
  }
}
