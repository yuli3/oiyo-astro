// 2026-12-10: the 밤톨 in the blossom and maple scenes, drawn on purpose like a ballpoint doodle
// ("캐릭은 밤티나게"): wobbly lines that boil frame to frame, colour printed off the line, a rough
// white sticker edge. It sits on top of the photo-real scene so the contrast is the joke.
// Same doodle rules as company-brain projects/content-business/pet-webtoon/bamti.mjs, all code-drawn.
import { useEffect, useMemo, useRef, useState } from 'react';

export type BamtiPose = 'blossom' | 'night' | 'maple';

const K = '#1b1b1b';

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A path template where every number wobbles a little, differently on every frame (the "boil"). */
function wobble(template: string, r: () => number, amp = 2.2): string {
  return template.replace(/-?\d+(\.\d+)?/g, (n) => (Number(n) + (r() * 2 - 1) * amp).toFixed(1));
}

const BODY = 'M40 132 Q36 84 98 52 Q104 50 106 54 Q164 84 160 132 Q158 174 100 176 Q42 174 40 132 Z';
const BOTTOM = 'M50 150 Q100 180 150 150 Q144 174 100 176 Q56 174 50 150 Z';
const MAT = 'M8 170 L188 162 L196 194 L2 198 Z';
const STONE = 'M20 176 Q30 160 100 162 Q172 160 182 178 Q176 198 100 198 Q24 198 20 176 Z';
const PETAL = 'M0 -12 Q9 -4 6 8 Q0 13 -6 8 Q-9 -4 0 -12 Z';
const LEAF = 'M0 -16 L4 -6 L14 -8 L8 1 L13 9 L3 6 L0 16 L-3 6 L-13 9 L-8 1 L-14 -8 L-4 -6 Z';

function drawing(pose: BamtiPose, frame: number, bump: number): string {
  const r = rng(frame * 7919 + 17);
  const w = (d: string, amp?: number) => wobble(d, r, amp);
  const misprint = (d: string, fill: string, dx = 5, dy = 4, sw = 4.5) =>
    `<path d="${d}" fill="${fill}" transform="translate(${dx} ${dy})"/><path d="${d}" fill="none" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const body = w(BODY);
  const night = pose === 'night';
  const parts: string[] = [];
  // Rough white sticker edge behind everything.
  parts.push(`<path d="${body}" fill="none" stroke="#fffdf4" stroke-width="16" stroke-linejoin="round"/>`);
  if (pose === 'maple') parts.push(misprint(w(STONE, 3), '#9a9a92', 4, 3));
  else {
    const mat = w(MAT, 3);
    parts.push(misprint(mat, night ? '#3d6fb8' : '#4f8fdc', 4, 3));
    // The checks of a picnic mat, drawn in a hurry.
    parts.push(`<path d="${w('M50 168 L46 196 M96 166 L96 197 M142 164 L148 195 M6 182 L192 177')}" stroke="#fffdf4" stroke-width="5" stroke-linecap="round" opacity=".85"/>`);
  }
  parts.push(`<g transform="translate(0 ${-bump})">`);
  parts.push(misprint(body, '#8a4b22'));
  parts.push(`<path d="${w(BOTTOM)}" fill="#ecd3a4" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/>`);
  // A shine scribble and the chestnut's tip.
  parts.push(`<path d="${w('M68 92 Q76 80 88 74')}" fill="none" stroke="#c98a55" stroke-width="5" stroke-linecap="round"/>`);
  // Face: uneven eyes, a ㅅ mouth, hatched blush.
  if (night) parts.push(`<path d="${w('M70 114 L88 116 M108 116 L126 113')}" stroke="${K}" stroke-width="4.5" stroke-linecap="round"/>`);
  else parts.push(`<circle cx="${(80 + r() * 2).toFixed(1)}" cy="112" r="4.2" fill="${K}"/><circle cx="${(118 + r() * 2).toFixed(1)}" cy="114" r="5.6" fill="${K}"/>`);
  parts.push(`<path d="${w('M91 134 L99 125 L107 134', 1.4)}" fill="none" stroke="${K}" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>`);
  parts.push(`<path d="${w('M60 126 l-5 8 M67 126 l-5 8 M74 126 l-5 8 M128 126 l-5 8 M135 126 l-5 8 M142 126 l-5 8', 1.2)}" stroke="#ff5f86" stroke-width="3" stroke-linecap="round"/>`);
  // Stubby arms.
  parts.push(`<path d="${w('M44 140 Q30 146 28 158 M156 138 Q168 140 172 150')}" fill="none" stroke="${K}" stroke-width="4.5" stroke-linecap="round"/>`);
  if (pose === 'blossom') {
    // A slice of gimbap in hand, a petal stuck on the head.
    parts.push(`<circle cx="176" cy="148" r="12" fill="${K}"/><circle cx="176" cy="148" r="8.5" fill="#fffdf4"/><circle cx="173" cy="146" r="2.6" fill="#ff9b2f"/><circle cx="179" cy="150" r="2.4" fill="#58b84a"/><circle cx="178" cy="144" r="2" fill="#ffd93b"/>`);
    parts.push(`<g transform="translate(116 60) rotate(28)"><path d="${w(PETAL, 1)}" fill="#ffc2d3" stroke="${K}" stroke-width="2.6"/></g>`);
  } else if (night) {
    // Tucked under a blanket of petals.
    parts.push(misprint(w('M34 150 Q60 138 100 146 Q140 138 166 150 Q164 172 100 176 Q36 172 34 150 Z'), '#f7a9c0', 3, 3, 3.5));
    parts.push(`<path d="${w('M58 156 q6 -6 12 0 M92 160 q6 -6 12 0 M128 156 q6 -6 12 0', 1.2)}" fill="none" stroke="${K}" stroke-width="2.6" stroke-linecap="round"/>`);
    parts.push(`<text x="132" y="62" font-size="20" font-family="ui-rounded, 'Comic Sans MS', sans-serif" fill="#fffdf4" stroke="${K}" stroke-width="1.2" transform="rotate(-10 132 62)">z z</text>`);
  } else {
    // A red maple leaf held up like a tiny umbrella, another one on the head.
    parts.push(`<path d="${w('M172 150 L170 104', 1.5)}" stroke="${K}" stroke-width="3.5" stroke-linecap="round"/>`);
    parts.push(`<g transform="translate(170 92) rotate(-12) scale(1.5)"><path d="${w(LEAF, 0.8)}" fill="#e2401c" stroke="${K}" stroke-width="1.8" stroke-linejoin="round"/></g>`);
    parts.push(`<g transform="translate(110 56) rotate(20)"><path d="${w(LEAF, 0.8)}" fill="#f59a1a" stroke="${K}" stroke-width="1.8" stroke-linejoin="round"/></g>`);
  }
  parts.push('</g>');
  return parts.join('');
}

export function BamtiChestnut({ pose, name, lines, reduced }: { pose: BamtiPose; name: string; lines: readonly string[]; reduced: boolean }) {
  const [frame, setFrame] = useState(0);
  const [say, setSay] = useState<string | null>(null);
  const [hop, setHop] = useState(0);
  const last = useRef(-1);
  // The boil: a new wobble about six times a second, like a hand-drawn loop.
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setFrame((f) => (f + 1) % 3), 170);
    return () => clearInterval(id);
  }, [reduced]);
  useEffect(() => {
    if (!say) return;
    const id = setTimeout(() => setSay(null), 2600);
    return () => clearTimeout(id);
  }, [say]);
  useEffect(() => {
    if (!hop) return;
    const id = setTimeout(() => setHop(0), 260);
    return () => clearTimeout(id);
  }, [hop]);
  const svg = useMemo(() => drawing(pose, frame, hop), [pose, frame, hop]);
  function poke() {
    let i = Math.floor(Math.random() * lines.length);
    if (i === last.current) i = (i + 1) % lines.length;
    last.current = i;
    setSay(lines[i]);
    setHop(10);
  }
  return (
    <button type="button" data-part="bamti" aria-label={name} onClick={poke}>
      {say && <span data-part="bamti-say" role="status">{say}</span>}
      <svg viewBox="-6 40 212 164" aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />
    </button>
  );
}
