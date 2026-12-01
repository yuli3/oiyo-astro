// 스키어 한 명의 간단한 물리: 경사면 중력 + 스키 방향으로 미끄러짐(옆 방향은 날이 잡아 줌) + 눈 마찰 + 공기 저항.
// 실제 스키를 흉내 낸 놀이용 근사다. 상수는 2026-12-01 손으로 맞췄다(45° 사면 최고 속도 약 140km/h).
import type { Terrain } from './terrain';

export interface Skier { x: number; z: number; vx: number; vz: number; heading: number; t: number; dist: number; top: number; startH: number; still: number; done: '' | 'edge' | 'stopped' }
export interface SkiInput { steer: number; brake: boolean }

const G = 9.81, MU = 0.05, MU_BRAKE = 0.55, DRAG = 0.004, GRIP = 5, GRIP_BRAKE = 2.2, TURN = 1.7;

/** 정상처럼 평평한 곳에서도 출발하도록 둘레 16방향 중 가장 낮은 쪽을 보고, 한 칸 반 내려가 밀고 출발한다(3m/s). */
export function startSkier(t: Terrain, x0: number, z0: number): Skier {
  const r = t.cell * 3;
  let best = 0, low = Infinity;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2, h = t.heightAt(x0 + Math.cos(a) * r, z0 + Math.sin(a) * r);
    if (h < low) { low = h; best = a; }
  }
  const x = x0 + Math.cos(best) * t.cell * 1.5, z = z0 + Math.sin(best) * t.cell * 1.5;
  return { x, z, vx: Math.cos(best) * 3, vz: Math.sin(best) * 3, heading: best, t: 0, dist: 0, top: 3, startH: t.heightAt(x, z), still: 0, done: '' };
}

export const speed = (s: Skier) => Math.hypot(s.vx, s.vz);

export function stepSkier(s: Skier, t: Terrain, input: SkiInput, dt: number): Skier {
  if (s.done) return s;
  const steer = Math.max(-1, Math.min(1, input.steer));
  let { vx, vz, heading } = s;
  const v0 = Math.hypot(vx, vz);
  // 빠를수록 덜 꺾인다.
  heading += steer * TURN * dt / (1 + v0 / 25);
  const [gx, gz] = t.gradient(s.x, s.z);
  const k = G / (1 + gx * gx + gz * gz);
  vx += -gx * k * dt; vz += -gz * k * dt;
  // 스키 방향 성분과 옆 성분으로 나눠 옆 성분을 줄인다(카빙).
  const dx = Math.cos(heading), dz = Math.sin(heading);
  const par = vx * dx + vz * dz;
  let px = vx - par * dx, pz = vz - par * dz;
  const keep = Math.exp(-(input.brake ? GRIP_BRAKE : GRIP) * dt);
  px *= keep; pz *= keep;
  vx = par * dx + px; vz = par * dz + pz;
  // 뒤로 미끄러지면 스키를 돌려 세운다.
  if (par < -0.5) heading = Math.atan2(vz, vx);
  // 마찰과 공기 저항.
  let v = Math.hypot(vx, vz);
  const decel = (input.brake ? MU_BRAKE : MU) * G + DRAG * v * v;
  const nv = Math.max(0, v - decel * dt);
  if (v > 0) { vx *= nv / v; vz *= nv / v; }
  v = nv;
  const x = s.x + vx * dt, z = s.z + vz * dt;
  const step = Math.hypot(x - s.x, z - s.z);
  const still = v < 0.4 ? s.still + dt : 0;
  const done: Skier['done'] = !t.inside(x, z, t.cell * 2) ? 'edge' : still > 2.5 && s.t > 2 ? 'stopped' : '';
  return { x, z, vx, vz, heading, t: s.t + dt, dist: s.dist + step, top: Math.max(s.top, v), startH: s.startH, still, done };
}

export function summary(s: Skier, t: Terrain) {
  return { seconds: s.t, km: s.dist / 1000, dropM: Math.max(0, s.startH - t.heightAt(s.x, s.z)), topKmh: s.top * 3.6 };
}
