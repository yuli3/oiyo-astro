/**
 * The sanctuary's photo-real rest scenes (2026-11-30): 불멍·물멍 from Ember & Tide plus
 * 해돋이·불꽃놀이·비멍·눈멍·반딧불·코스모스, and (2026-12-10) 벚꽃놀이·단풍, all drawn by one full-screen
 * shader renderer.
 *
 * This class owns the canvas, the frame loop and the live state the shaders read. React only
 * calls its actions (add a log, skip a stone…) and listens for a few events to show labels.
 */
import type { SanctuaryScene } from '../sounds';
import type { AudioScene, RestAudio } from './audio';
import type { FirePhoto, FxPhoto, RestMode, RestRenderer, SkyPhoto } from './renderer';
import {
  POWDERS,
  POWDER_ORDER,
  REST_BEST_KEY,
  addLog,
  blowWind,
  burnFire,
  createWind,
  gustOf,
  touchWind,
  type WindState,
  createFire,
  createMallow,
  flameIntensity,
  powderMix,
  simulateStone,
  stoneAt,
  swash,
  throwFromSwipe,
  toastMallow,
  toastShade,
  type FireState,
  type MallowState,
  type PowderId,
  type StoneFlight,
  type Throw,
} from './rules';

export type RestScene = Exclude<SanctuaryScene, 'temple'>;
export type SeaSky = 'sunset' | 'night';

export const REST_SCENES: readonly RestScene[] = ['fire', 'water', 'rain', 'snow', 'fireflies', 'dawn', 'fireworks', 'cosmos', 'blossom', 'maple'];

const DIR = '/images/sanctuary/rest/';

/** Photos made for OIYO with Cloudflare Workers AI (FLUX.1 schnell). */
export const FIRE_PHOTO: FirePhoto = { src: `${DIR}fire.webp`, pit: [0.52, 0.315], width: 0.17 };

export const SKIES: Record<SeaSky | 'dawn', SkyPhoto> = {
  sunset: {
    src: `${DIR}sky-sunset.webp`,
    horizon: 10 / 620,
    span: [1.45, 1.45 * (610 / 1024)],
    light: [0, 0.034],
    lightColor: [1.0, 0.55, 0.28],
    ambient: [0.36, 0.25, 0.27],
    sand: [0.74, 0.58, 0.45],
    night: false,
  },
  night: {
    src: `${DIR}sky-night.webp`,
    horizon: 10 / 822,
    span: [1.45, 1.45 * (812 / 1024)],
    light: [0.14, 0.19],
    lightColor: [0.62, 0.7, 0.86],
    ambient: [0.05, 0.075, 0.12],
    sand: [0.5, 0.48, 0.46],
    night: true,
  },
  dawn: {
    src: `${DIR}sky-dawn.webp`,
    horizon: 10 / 786,
    span: [1.45, 1.45 * (776 / 1024)],
    light: [0, 0.03],
    lightColor: [1.0, 0.68, 0.42],
    ambient: [0.34, 0.3, 0.34],
    sand: [0.72, 0.6, 0.5],
    night: false,
  },
};

type FxScene = 'rain' | 'snow' | 'fireflies' | 'cosmos' | 'blossom' | 'maple';

export const FX_PHOTOS: Record<FxScene | 'blossomNight', FxPhoto> = {
  rain: { src: `${DIR}rain.webp`, kind: 'rain', water: 0.465, skyline: 0.9, focus: [0.5, 0.45] },
  snow: { src: `${DIR}snow.webp`, kind: 'snow', water: -1, skyline: 0.8, focus: [0.5, 0.4] },
  fireflies: { src: `${DIR}fireflies.webp`, kind: 'fireflies', water: -1, skyline: 0.7, focus: [0.55, 0.45] },
  cosmos: { src: `${DIR}cosmos.webp`, kind: 'cosmos', water: -1, skyline: 0.62, focus: [0.5, 0.45] },
  // 2026-12-10 (CHOSEUN: "온라인 산사에 벚꽃놀이 등 추가"): a stream under cherry trees by day, a lantern
  // path by night, and a maple stair up to a temple gate. Petals and leaves are drawn by the shader.
  blossom: { src: `${DIR}blossom-day.webp`, kind: 'blossom', water: -1, skyline: 0.9, canopy: 0.6, focus: [0.42, 0.5] },
  blossomNight: { src: `${DIR}blossom-night.webp`, kind: 'blossom', water: -1, skyline: 0.9, canopy: 0.55, focus: [0.5, 0.45] },
  maple: { src: `${DIR}maple.webp`, kind: 'maple', water: -1, skyline: 0.9, canopy: 0.55, focus: [0.5, 0.48] },
};

/** Scenes where wind carries petals or leaves, and a touch sends a gust. */
export const WINDY: readonly RestScene[] = ['blossom', 'maple'];

/** The synth the "scene sound" slider plays for each scene. */
export const AUDIO_SCENE: Record<RestScene, AudioScene> = {
  fire: 'fire',
  water: 'sea',
  dawn: 'sea',
  fireworks: 'sea',
  rain: 'rain',
  snow: 'wind',
  fireflies: 'crickets',
  cosmos: 'crickets',
  blossom: 'wind',
  maple: 'wind',
};

export function modeOf(scene: RestScene): RestMode {
  if (scene === 'fire') return 'fire';
  if (scene === 'water' || scene === 'dawn' || scene === 'fireworks') return 'sea';
  return 'fx';
}

const LOG_DROP = 0.75;

export interface RestEvents {
  logs?: (n: number) => void;
  /** A stone run ended: skips, and whether it beat the saved best. */
  landed?: (skips: number, best: number) => void;
}

export function readBest(): number {
  try {
    const v = Number(localStorage.getItem(REST_BEST_KEY));
    return Number.isFinite(v) && v > 0 ? Math.floor(v) : 0;
  } catch {
    return 0;
  }
}

export class RestEngine {
  private renderer: RestRenderer | null = null;
  private raf = 0;
  private alive = true;
  private ro: ResizeObserver | null = null;
  // Page-load clock (same as the audio), so the surf sound stays in step after scene changes.
  private t0 = 0;
  private scene: RestScene = 'fire';
  private sky: SeaSky = 'sunset';
  private fire: FireState = createFire();
  private mallow: MallowState = createMallow();
  private mallowIn = 0;
  private holding = false;
  private powder: PowderId | null = null;
  private powderAt = -100;
  private flare = 0;
  private logAt = -100;
  private logLanded = true;
  private flight: StoneFlight | null = null;
  private flightAt = 0;
  private bouncesDone = 0;
  private ripples: { x: number; z: number; t: number; strength: number }[] = [];
  private bursts: { az: number; el: number; t: number; hue: number }[] = [];
  private nextAuto = 1.5;
  private taps: { u: number; v: number; t: number; strength: number }[] = [];
  private lastWall = Date.now();
  private swipe: { id: number; pts: { x: number; y: number; t: number }[] } | null = null;
  private wind: WindState = createWind();
  private night = false;

  constructor(
    private canvas: HTMLCanvasElement,
    private audio: () => Promise<RestAudio | null>,
    private events: RestEvents = {},
  ) {}

  now(): number {
    return performance.now() / 1000 - this.t0;
  }

  get fuel(): number {
    return this.fire.fuel;
  }

  /** Resolves false when WebGL cannot start. */
  async start(scene: RestScene): Promise<boolean> {
    this.scene = scene;
    const { RestRenderer } = await import('./renderer');
    if (!this.alive) return false;
    let r: RestRenderer;
    try {
      r = new RestRenderer(this.canvas, FIRE_PHOTO);
    } catch {
      return false;
    }
    this.renderer = r;
    this.apply();
    r.resize();
    this.ro = new ResizeObserver(() => r.resize());
    this.ro.observe(this.canvas);
    let last = performance.now();
    const frame = (ms: number) => {
      if (!this.alive) return;
      const dtMs = ms - last;
      last = ms;
      this.frame(r, dtMs);
      this.raf = requestAnimationFrame(frame);
    };
    this.raf = requestAnimationFrame(frame);
    return true;
  }

  private apply(): void {
    const r = this.renderer;
    if (!r) return;
    const mode = modeOf(this.scene);
    r.setMode(mode);
    if (mode === 'sea') {
      r.setSky(this.scene === 'dawn' ? SKIES.dawn : this.scene === 'fireworks' ? SKIES.night : SKIES[this.sky]);
      // The fireworks have the night to themselves.
      r.setMoon(this.scene !== 'fireworks');
    } else if (mode === 'fx') {
      r.setFx(this.fxPhoto(this.scene));
    }
    this.ripples = [];
    this.taps = [];
    this.bursts = [];
    this.flight = null;
    this.nextAuto = this.now() + 1.2;
  }

  private fxPhoto(scene: RestScene): FxPhoto {
    if (scene === 'blossom' && this.night) return FX_PHOTOS.blossomNight;
    return FX_PHOTOS[scene as FxScene];
  }

  /** 밤벚꽃: the blossom scene by night. */
  setNight(night: boolean): void {
    if (night === this.night) return;
    this.night = night;
    if (this.scene === 'blossom') this.apply();
  }

  /** A gust of wind (a touch, or 꽃잎 띄우기): petals and leaves swirl for a few seconds. */
  gust(): void {
    this.wind = touchWind(this.wind);
  }

  setScene(scene: RestScene): void {
    if (scene === this.scene) return;
    this.scene = scene;
    this.apply();
  }

  setSky(sky: SeaSky): void {
    this.sky = sky;
    if (this.scene === 'water') this.apply();
  }

  /** Warm the next photos so switching scenes does not flash. */
  preload(scenes: readonly RestScene[]): void {
    const r = this.renderer;
    if (!r) return;
    for (const s of scenes) {
      const m = modeOf(s);
      if (m === 'fx') r.preload(this.fxPhoto(s).src);
      else if (m === 'sea') r.preload((s === 'dawn' ? SKIES.dawn : s === 'fireworks' ? SKIES.night : SKIES[this.sky]).src);
    }
  }

  private frame(r: RestRenderer, dtMs: number): void {
    const dt = Math.min(0.1, dtMs / 1000);
    const t = this.now();
    // Fuel burns on the wall clock so a hidden tab still burns down.
    const wall = Date.now();
    this.fire = burnFire(this.fire, Math.min(600, (wall - this.lastWall) / 1000));
    this.lastWall = wall;
    this.flare = Math.max(0, this.flare - dt * 0.9);
    if (!this.logLanded && t - this.logAt >= LOG_DROP) {
      this.logLanded = true;
      this.fire = addLog(this.fire);
      this.flare = 1;
      this.events.logs?.(this.fire.logs);
      void this.audio().then((a) => a?.setFuel(this.fire.fuel));
    }
    const intensity = flameIntensity(this.fire.fuel);
    this.mallowIn = Math.max(0, Math.min(1, this.mallowIn + (this.holding ? 1.6 : -2.2) * dt));
    if (this.holding && this.mallowIn > 0.95) this.mallow = toastMallow(this.mallow, dt, intensity);
    if (!this.holding && this.mallowIn === 0 && this.mallow.toast > 0) this.mallow = createMallow();
    const mix = this.powder ? powderMix(t - this.powderAt) : 0;
    const tint = this.powder ? POWDERS[this.powder].rgb : ([1, 1, 1] as const);
    const logK = Math.min(1, (t - this.logAt) / LOG_DROP);
    const logVis = this.logLanded ? Math.max(0, 1 - (t - this.logAt - LOG_DROP) / 0.6) : 1;

    let stone: [number, number, number, number] = [0, 0, 0, 0];
    if (this.flight) {
      const ft = t - this.flightAt;
      const f = this.flight;
      while (this.bouncesDone < f.bounces.length && f.bounces[this.bouncesDone].t <= ft) {
        const b = f.bounces[this.bouncesDone];
        this.ripples.push({ x: b.x, z: b.z, t: this.flightAt + b.t, strength: b.sink ? 1.3 : 0.8 });
        if (this.ripples.length > 12) this.ripples.shift();
        this.bouncesDone++;
      }
      const pos = stoneAt(f, ft);
      if (pos) {
        const scr = r.project(pos[0], pos[1], pos[2]);
        if (scr) stone = [scr[0], scr[1], Math.max(0.003, 0.045 * r.sizeAt(pos[2]) * 2), 1];
      } else {
        const skips = f.skips;
        this.flight = null;
        let best = readBest();
        if (skips > best) {
          best = skips;
          try {
            localStorage.setItem(REST_BEST_KEY, String(skips));
          } catch {
            // storage may be unavailable
          }
        }
        this.events.landed?.(skips, best);
      }
    }

    if (this.scene === 'fireworks' && t >= this.nextAuto) {
      this.launch();
      this.nextAuto = t + 2.2 + Math.random() * 3.2;
    }
    this.bursts = this.bursts.filter((b) => t - b.t < 3.8);
    this.taps = this.taps.filter((p) => t - p.t < 4.2);

    if (WINDY.includes(this.scene)) this.wind = blowWind(this.wind, t, dt);

    const sw = swash(t);
    r.render(
      t,
      dtMs,
      {
        intensity,
        tint: [tint[0], tint[1], tint[2]],
        tintMix: mix,
        flare: this.flare,
        mallow: [this.mallowIn, toastShade(this.mallow.toast), this.mallow.burning ? 1 : 0],
        log: [logK, this.logAt > 0 ? logVis : 0],
      },
      { reach: sw.reach, phase: sw.phase, ripples: this.ripples, stone, bursts: this.bursts },
      { taps: this.taps, wind: this.wind.pos, gust: gustOf(this.wind, t) },
    );
  }

  // ── Actions ──────────────────────────────────────────────────────────────

  addLog(): void {
    if (!this.logLanded) return;
    this.logAt = this.now();
    this.logLanded = false;
    void this.audio().then((a) => setTimeout(() => a?.log(), LOG_DROP * 1000 - 40));
  }

  poke(): void {
    this.flare = Math.max(this.flare, 0.45);
    void this.audio().then((a) => a?.poke());
  }

  nextPowder(): PowderId {
    const idx = this.powder ? POWDER_ORDER.indexOf(this.powder) : -1;
    const next = POWDER_ORDER[(idx + 1) % POWDER_ORDER.length];
    this.powder = next;
    this.powderAt = this.now();
    this.flare = Math.max(this.flare, 0.5);
    void this.audio().then((a) => a?.powder());
    return next;
  }

  holdMallow(on: boolean): void {
    if (on) void this.audio();
    this.holding = on;
  }

  get mallowReady(): boolean {
    return this.mallowIn > 0.9;
  }

  get mallowState(): MallowState {
    return this.mallow;
  }

  get flying(): boolean {
    return this.flight !== null;
  }

  /** Returns the flight so the caller can time its message, or null while a stone is in the air. */
  throwStone(th: Throw): StoneFlight | null {
    if (this.flight || modeOf(this.scene) !== 'sea') return null;
    const f = simulateStone(th);
    this.flight = f;
    this.flightAt = this.now();
    this.bouncesDone = 0;
    void this.audio().then((a) => {
      for (const b of f.bounces) a?.stone(b.sink ? 'plop' : 'skip', b.t, b.z);
    });
    return f;
  }

  quickThrow(): StoneFlight | null {
    const r = Math.random();
    return this.throwStone(throwFromSwipe((r - 0.5) * 0.12, -0.25 - r * 0.2, 110 + r * 120));
  }

  /** Send up a firework, aimed at a screen point when one is given. */
  launch(fx?: number, fy?: number): void {
    const r = this.renderer;
    const t = this.now();
    let az = (Math.random() - 0.5) * 1.0;
    let el = 0.1 + Math.random() * 0.16;
    if (r && fx !== undefined && fy !== undefined) {
      const at = r.skyAt(fx, fy);
      if (at) [az, el] = [at[0], Math.max(0.1, at[1])];
    }
    this.bursts.push({ az, el, t: t + 1.1, hue: Math.random() });
    if (this.bursts.length > 6) this.bursts.shift();
    void this.audio().then((a) => a?.firework(1.1 + 0.4, 0.6 + Math.random() * 0.4));
  }

  /** Touch the water (rain pond, firefly stream) or the sky (fireworks). */
  tap(fx: number, fy: number): void {
    const r = this.renderer;
    if (!r) return;
    if (this.scene === 'fireworks') {
      this.launch(fx, fy);
      return;
    }
    if (modeOf(this.scene) !== 'fx') return;
    if (WINDY.includes(this.scene)) {
      this.gust();
      return;
    }
    const [u, v] = r.fxUv(fx, fy);
    this.taps.push({ u, v, t: this.now(), strength: 1 });
    if (this.taps.length > 6) this.taps.shift();
    if (this.scene === 'rain') void this.audio().then((a) => a?.stone('plop', 0, 20));
  }

  // ── Pointer: a flick throws a stone on the sea, a tap pokes the fire or touches the scene ──

  pointerDown(e: PointerEvent | React.PointerEvent): void {
    this.swipe = { id: e.pointerId, pts: [{ x: e.clientX, y: e.clientY, t: performance.now() }] };
  }

  pointerMove(e: PointerEvent | React.PointerEvent): void {
    const s = this.swipe;
    if (!s || s.id !== e.pointerId) return;
    s.pts.push({ x: e.clientX, y: e.clientY, t: performance.now() });
    if (s.pts.length > 24) s.pts.shift();
  }

  /** Returns the stone flight when this gesture threw one. */
  pointerUp(e: PointerEvent | React.PointerEvent): StoneFlight | null {
    const s = this.swipe;
    this.swipe = null;
    if (!s || s.id !== e.pointerId) return null;
    const rect = this.canvas.getBoundingClientRect();
    const h = rect.height || 1;
    const end = { x: e.clientX, y: e.clientY, t: performance.now() };
    const first = s.pts[0];
    // The throw uses the flick at release, not how long the finger was down.
    const from = s.pts.find((p) => end.t - p.t <= 140) ?? s.pts[s.pts.length - 1];
    const totalUp = (first.y - end.y) / h;
    const fx = (end.x - rect.left) / (rect.width || 1);
    const fy = 1 - (end.y - rect.top) / h;
    const mode = modeOf(this.scene);
    if (mode === 'sea' && this.scene !== 'fireworks' && totalUp > 0.05) {
      const dx = (end.x - from.x) / h;
      const dy = (end.y - from.y) / h;
      return this.throwStone(throwFromSwipe(dx, Math.min(dy, -0.02), Math.max(16, end.t - from.t)));
    }
    if (Math.abs(totalUp) > 0.05) return null;
    if (mode === 'fire') this.poke();
    else this.tap(fx, fy);
    return null;
  }

  pointerCancel(): void {
    this.swipe = null;
  }

  dispose(): void {
    this.alive = false;
    cancelAnimationFrame(this.raf);
    this.ro?.disconnect();
    this.renderer?.dispose();
    this.renderer = null;
  }
}
