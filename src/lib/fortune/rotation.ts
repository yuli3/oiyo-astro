/**
 * 결정론적 순열 추첨 공용 엔진 (zero-dependency).
 *
 * 왜 분리했나 (2026-12-28): periodic.ts 안에만 있던 순환 추첨을 공용 모듈로
 * 추출해 microActions, 합성해석 긴장 질문, 주기형 운세 등 모든 해석 풀이
 * 동일한 비중복·경계 회피 보장을 받도록 한다.
 *
 * 보장 성질:
 *  1) 안정성: 같은 seed + 같은 t 면 항상 같은 항목
 *  2) 비중복: 풀 크기 n 동안 한 번도 중복되지 않음
 *  3) 경계 회피: 직전 회차 꼬리 K개와 새 회차 머리 K개가 겹치지 않아
 *     재등장 간격이 항상 K = floor((n - 1) / 3) 를 넘는다.
 */

// FNV-1a + murmur3 fmix32 마무리. fmix32 없이 FNV 만 쓰면 마지막 글자만
// 다른 문자열("…#12941" vs "…#12942")의 해시 상위 비트가 거의 같아진다. (2026-09-09 발견)
export function seedHash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  h ^= h >>> 16;
  h = Math.imul(h, 2246822507);
  h ^= h >>> 13;
  h = Math.imul(h, 3266489909);
  h ^= h >>> 16;
  return h >>> 0;
}

/** 시드에서 뽑은 mulberry32 PRNG. 순열을 만들 때만 쓴다. */
function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** (시드, 회차)로 결정되는 0..n-1 순열. */
function permutation(n: number, seed: string, cycle: number): number[] {
  const next = rng(seedHash(`${seed}#c${cycle}`));
  const out = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function noRepeatWindow(n: number): number {
  return Math.max(0, Math.floor((n - 1) / 3));
}

function adjustedPermutation(n: number, seed: string, cycle: number): number[] {
  const perm = permutation(n, seed, cycle).slice();
  const k = noRepeatWindow(n);
  if (k < 1) return perm;
  const prevTail = new Set(permutation(n, seed, cycle - 1).slice(n - k));
  for (let i = 0; i < k; i++) {
    if (!prevTail.has(perm[i])) continue;
    for (let j = k; j < n - k; j++) {
      if (!prevTail.has(perm[j])) {
        [perm[i], perm[j]] = [perm[j], perm[i]];
        break;
      }
    }
  }
  return perm;
}

/**
 * 순환 추첨. 같은 시드로 t 를 하나씩 올리면 풀을 한 바퀴 다 돈 뒤에야 반복한다.
 * t 가 음수여도(과거 날짜 흐름 계산) 올바른 회차로 떨어지게 floor 나눗셈을 쓴다.
 */
export function pickCycled<T>(arr: readonly T[], seed: string, t: number): T {
  const n = arr.length;
  if (n <= 1) return arr[0];
  const cycle = Math.floor(t / n);
  const pos = t - cycle * n;
  return arr[adjustedPermutation(n, seed, cycle)[pos]];
}

/** 풀 크기 n 에서 같은 항목이 다시 나오기까지 보장되는 최소 주기 수. */
export function guaranteedGap(n: number): number {
  return n <= 1 ? 0 : noRepeatWindow(n);
}
