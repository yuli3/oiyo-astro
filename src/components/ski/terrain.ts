// 실제 지형 스키 (2026-12-01). 세운이 가져온 "실제 몽블랑 지형으로 만든 스키 시뮬레이터" 사례에서.
// 높이 격자는 AWS Terrain Tiles(terrarium, z13)에서 미리 구워 public/labs/ski/*.bin에 둔다(uint16 LE, 0.1m 단위, 0행=북쪽).
// 런타임에는 외부 요청 없이 이 파일만 읽는다.

export interface SkiMap {
  id: 'montblanc' | 'balwang';
  file: string;
  n: number; // 격자 한 변의 점 수
  size: number; // 격자 한 변의 길이(m)
  starts: { id: string; row: number; col: number }[];
}

// row/col은 bake 스크립트의 위경도 상자에서 계산했다(2026-12-01). 정상 좌표는 격자 최고점, 에귀 뒤 미디는 45.8786N 6.8874E.
export const SKI_MAPS: SkiMap[] = [
  { id: 'montblanc', file: '/labs/ski/montblanc.bin', n: 320, size: 12000, starts: [{ id: 'midi', row: 149, col: 164 }, { id: 'summit', row: 285, col: 117 }] },
  { id: 'balwang', file: '/labs/ski/balwang.bin', n: 256, size: 6000, starts: [{ id: 'summit', row: 208, col: 110 }] },
];

export class Terrain {
  readonly cell: number;
  readonly min: number;
  readonly max: number;
  constructor(readonly n: number, readonly size: number, readonly h: Float32Array) {
    this.cell = size / (n - 1);
    let lo = Infinity, hi = -Infinity;
    for (const v of h) { if (v < lo) lo = v; if (v > hi) hi = v; }
    this.min = lo; this.max = hi;
  }

  static fromBuffer(buf: ArrayBuffer, n: number, size: number) {
    const raw = new Uint16Array(buf);
    const h = new Float32Array(n * n);
    for (let i = 0; i < h.length; i++) h[i] = (raw[i] ?? 0) / 10;
    return new Terrain(n, size, h);
  }

  /** 격자 (row,col) → 월드 (x,z). x=동쪽, z=남쪽, 원점은 가운데. */
  toWorld(row: number, col: number): [number, number] {
    return [col * this.cell - this.size / 2, row * this.cell - this.size / 2];
  }

  inside(x: number, z: number, margin = 0) {
    const half = this.size / 2 - margin;
    return x > -half && x < half && z > -half && z < half;
  }

  private at(r: number, c: number) {
    const n = this.n;
    return this.h[Math.min(n - 1, Math.max(0, r)) * n + Math.min(n - 1, Math.max(0, c))];
  }

  /** 쌍선형 보간 높이(m). */
  heightAt(x: number, z: number) {
    const gc = (x + this.size / 2) / this.cell, gr = (z + this.size / 2) / this.cell;
    const c = Math.floor(gc), r = Math.floor(gr), fc = gc - c, fr = gr - r;
    return this.at(r, c) * (1 - fc) * (1 - fr) + this.at(r, c + 1) * fc * (1 - fr) + this.at(r + 1, c) * (1 - fc) * fr + this.at(r + 1, c + 1) * fc * fr;
  }

  /** 경사 (dh/dx, dh/dz). 한 칸 거리의 중앙 차분. */
  gradient(x: number, z: number): [number, number] {
    const d = this.cell * 0.5;
    return [(this.heightAt(x + d, z) - this.heightAt(x - d, z)) / (2 * d), (this.heightAt(x, z + d) - this.heightAt(x, z - d)) / (2 * d)];
  }
}
