import { describe, expect, it } from 'vitest';
import { Terrain } from './terrain';
import { startSkier, stepSkier, speed, summary } from './physics';

// 남쪽(+z)으로 갈수록 낮아지는 20° 사면.
function slope(n = 65, size = 2000, deg = 20) {
  const h = new Float32Array(n * n), cell = size / (n - 1), tan = Math.tan((deg * Math.PI) / 180);
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) h[r * n + c] = 2000 - r * cell * tan;
  return new Terrain(n, size, h);
}

describe('terrain', () => {
  it('reads uint16 decimeters', () => {
    const buf = new Uint16Array([10000, 20000, 30000, 40000]).buffer;
    const t = Terrain.fromBuffer(buf, 2, 100);
    expect(t.heightAt(-50, -50)).toBeCloseTo(1000);
    expect(t.heightAt(0, 0)).toBeCloseTo(2500);
    expect(t.max).toBe(4000);
  });
  it('gradient points downhill to the south', () => {
    const [gx, gz] = slope().gradient(0, 0);
    expect(gx).toBeCloseTo(0, 5);
    expect(gz).toBeCloseTo(-Math.tan((20 * Math.PI) / 180), 3);
  });
});

describe('skier', () => {
  it('starts facing downhill and speeds up', () => {
    const t = slope();
    let s = startSkier(t, 0, -800);
    expect(Math.sin(s.heading)).toBeGreaterThan(0.9); // +z
    for (let i = 0; i < 60; i++) s = stepSkier(s, t, { steer: 0, brake: false }, 1 / 30);
    expect(speed(s)).toBeGreaterThan(4);
    expect(s.z).toBeGreaterThan(-800);
  });
  it('reaches a terminal speed instead of running away', () => {
    const t = slope(65, 40000, 30);
    let s = startSkier(t, 0, -18000);
    for (let i = 0; i < 30 * 120 && !s.done; i++) s = stepSkier(s, t, { steer: 0, brake: false }, 1 / 30);
    expect(s.top * 3.6).toBeLessThan(150);
    expect(s.top * 3.6).toBeGreaterThan(80);
  });
  it('braking keeps it slow and steering turns it', () => {
    const t = slope();
    let a = startSkier(t, 0, -800), b = a;
    for (let i = 0; i < 150; i++) { a = stepSkier(a, t, { steer: 0, brake: false }, 1 / 30); b = stepSkier(b, t, { steer: 1, brake: true }, 1 / 30); }
    expect(speed(b)).toBeLessThan(speed(a));
    expect(b.heading).not.toBeCloseTo(a.heading, 1);
  });
  it('stops at the edge and sums up the run', () => {
    const t = slope(65, 600, 25);
    let s = startSkier(t, 0, 0);
    for (let i = 0; i < 30 * 60 && !s.done; i++) s = stepSkier(s, t, { steer: 0, brake: false }, 1 / 30);
    expect(s.done).toBe('edge');
    const sum = summary(s, t);
    expect(sum.dropM).toBeGreaterThan(100);
    expect(sum.km).toBeGreaterThan(0.2);
  });
  it('stops on flat ground', () => {
    const t = new Terrain(9, 800, new Float32Array(81).fill(1000));
    let s = startSkier(t, 0, 0);
    for (let i = 0; i < 30 * 10 && !s.done; i++) s = stepSkier(s, t, { steer: 0, brake: false }, 1 / 30);
    expect(s.done).toBe('stopped');
  });
});
