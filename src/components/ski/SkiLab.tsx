// 실제 지형 스키 실험실 화면(2026-12-01). 지도 고르기 → 출발 → 결과. 3D 장면은 따로 불러온다.
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import type { Locale } from '../../i18n';
import { Button } from '@/components/ui/button';
import { canUseWebGL } from '../sanctuary/webgl';
import { skiCopy } from './copy';
import { SKI_MAPS, Terrain } from './terrain';
import { startSkier, summary, type SkiInput, type Skier } from './physics';
import type { Hud } from './SkiScene3D';

const Scene = lazy(() => import('./SkiScene3D'));

type PlaceId = 'montblanc-midi' | 'montblanc-summit' | 'balwang-summit';
const PLACES: { id: PlaceId; map: (typeof SKI_MAPS)[number]['id']; start: string; treeline: number }[] = [
  { id: 'montblanc-midi', map: 'montblanc', start: 'midi', treeline: 2000 },
  { id: 'montblanc-summit', map: 'montblanc', start: 'summit', treeline: 2000 },
  // 발왕산은 겨울 스키장이라 숲 위에도 눈이 덮인 것으로 칠한다.
  { id: 'balwang-summit', map: 'balwang', start: 'summit', treeline: 0 },
];

const fmt = (n: number, d = 0) => n.toLocaleString(undefined, { maximumFractionDigits: d, minimumFractionDigits: d });
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export default function SkiLab({ locale }: { locale: Locale }) {
  const t = skiCopy[locale];
  const [place, setPlace] = useState<PlaceId>('montblanc-midi');
  const [terrain, setTerrain] = useState<Terrain | null>(null);
  const [webgl, setWebgl] = useState(true);
  const [running, setRunning] = useState(false);
  const [hud, setHud] = useState<Hud | null>(null);
  const [result, setResult] = useState<ReturnType<typeof summary> & { why: Skier['done'] } | null>(null);
  const skier = useRef<Skier | null>(null);
  const input = useRef<SkiInput>({ steer: 0, brake: false });
  const cache = useRef(new Map<string, Terrain>());
  const cfg = PLACES.find((p) => p.id === place)!;
  const map = SKI_MAPS.find((m) => m.id === cfg.map)!;

  useEffect(() => { setWebgl(canUseWebGL()); }, []);

  useEffect(() => {
    let alive = true;
    setRunning(false); setResult(null);
    const hit = cache.current.get(map.id);
    const ready = (tr: Terrain) => {
      if (!alive) return;
      const st = map.starts.find((s) => s.id === cfg.start)!;
      const [x, z] = tr.toWorld(st.row, st.col);
      skier.current = startSkier(tr, x, z);
      setTerrain(tr);
      setHud({ alt: tr.heightAt(skier.current.x, skier.current.z), kmh: 0, t: 0 });
    };
    if (hit) ready(hit);
    else {
      setTerrain(null);
      fetch(map.file).then((r) => r.arrayBuffer()).then((b) => { const tr = Terrain.fromBuffer(b, map.n, map.size); cache.current.set(map.id, tr); ready(tr); }).catch(() => {});
    }
    return () => { alive = false; };
  }, [map, cfg.start]);

  const go = useCallback(() => {
    if (!terrain) return;
    const st = map.starts.find((s) => s.id === cfg.start)!;
    const [x, z] = terrain.toWorld(st.row, st.col);
    skier.current = startSkier(terrain, x, z);
    setResult(null); setRunning(true);
    (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.('event', 'ski_lab_start', { place });
  }, [terrain, map, cfg.start, place]);

  const done = useCallback((s: Skier) => {
    if (!terrain) return;
    setRunning(false);
    setResult({ ...summary(s, terrain), why: s.done });
    (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.('event', 'ski_lab_finish', { place, drop_m: Math.round(summary(s, terrain).dropM) });
  }, [terrain, place]);

  // 키보드: ← → 방향, ↓/스페이스 감속.
  useEffect(() => {
    const keys = new Set<string>();
    const sync = () => { input.current = { steer: (keys.has('ArrowRight') || keys.has('d') ? 1 : 0) - (keys.has('ArrowLeft') || keys.has('a') ? 1 : 0), brake: keys.has('ArrowDown') || keys.has(' ') || keys.has('s') }; };
    const down = (e: KeyboardEvent) => { if (!running) return; if (['ArrowLeft', 'ArrowRight', 'ArrowDown', ' '].includes(e.key)) e.preventDefault(); keys.add(e.key); sync(); };
    const up = (e: KeyboardEvent) => { keys.delete(e.key); sync(); };
    window.addEventListener('keydown', down); window.addEventListener('keyup', up);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); };
  }, [running]);

  const hold = (steer: number, brake: boolean) => ({
    onPointerDown: (e: React.PointerEvent) => { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); input.current = { steer, brake }; },
    onPointerUp: () => { input.current = { steer: 0, brake: false }; },
    onPointerCancel: () => { input.current = { steer: 0, brake: false }; },
  });

  return (
    <main className="min-h-dvh bg-background text-foreground">
      <div className="mx-auto max-w-5xl px-4 py-6">
        <p className="text-sm text-muted-foreground">{t.eyebrow}</p>
        <h1 className="mt-1 text-3xl font-bold">{t.title}</h1>
        <p className="mt-2 text-base text-muted-foreground">{t.lead}</p>

        <div className="mt-4 flex flex-wrap items-end gap-3">
          <label className="text-sm font-semibold">
            {t.choose}
            <select className="mt-1 block min-h-11 rounded-md border border-input bg-background px-3 text-base" value={place} onChange={(e) => setPlace(e.target.value as PlaceId)} disabled={running}>
              {PLACES.map((p) => <option key={p.id} value={p.id}>{t.places[p.id]}</option>)}
            </select>
          </label>
          <Button size="lg" onClick={go} disabled={!terrain || running || !webgl}>{result ? t.again : t.start}</Button>
        </div>

        <div className="relative mt-4 aspect-square w-full overflow-hidden rounded-xl border border-border sm:aspect-video">
          {!webgl ? (
            <p className="p-6 text-base">{t.noWebgl}</p>
          ) : terrain ? (
            <Suspense fallback={<p className="p-6 text-base">{t.loading}…</p>}>
              <Scene terrain={terrain} treeline={cfg.treeline} skier={skier} input={input} running={running} onHud={setHud} onDone={done} />
            </Suspense>
          ) : (
            <p className="p-6 text-base">{t.loading}…</p>
          )}
          {hud && (
            <div className="pointer-events-none absolute left-3 top-3 rounded-lg bg-background/80 px-3 py-2 text-sm font-semibold tabular-nums shadow" aria-live="off">
              <div>{t.alt} {fmt(hud.alt)} m</div>
              <div>{t.speed} {fmt(hud.kmh)} km/h</div>
              <div>{t.time} {clock(hud.t)}</div>
            </div>
          )}
          {result && (
            <div className="absolute inset-x-3 bottom-3 rounded-lg bg-background/90 p-4 shadow" role="status">
              <p className="text-lg font-bold">{t.resultTitle}</p>
              <p className="text-sm text-muted-foreground">{result.why === 'edge' ? t.resultEdge : t.resultStopped}</p>
              <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-sm tabular-nums sm:grid-cols-4">
                <div><dt className="text-muted-foreground">{t.time}</dt><dd className="font-semibold">{clock(result.seconds)}</dd></div>
                <div><dt className="text-muted-foreground">{t.dist}</dt><dd className="font-semibold">{fmt(result.km, 2)} km</dd></div>
                <div><dt className="text-muted-foreground">{t.drop}</dt><dd className="font-semibold">{fmt(result.dropM)} m</dd></div>
                <div><dt className="text-muted-foreground">{t.top}</dt><dd className="font-semibold">{fmt(result.topKmh)} km/h</dd></div>
              </dl>
            </div>
          )}
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2 select-none" aria-hidden={!running}>
          <Button variant="outline" size="lg" className="min-h-14 touch-none" disabled={!running} {...hold(-1, false)}>← {t.left}</Button>
          <Button variant="outline" size="lg" className="min-h-14 touch-none" disabled={!running} {...hold(0, true)}>{t.brake}</Button>
          <Button variant="outline" size="lg" className="min-h-14 touch-none" disabled={!running} {...hold(1, false)}>{t.right} →</Button>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{t.keys}</p>

        <section className="mt-6 space-y-2 text-sm text-muted-foreground">
          <p>{t.how}</p>
          <p>{t.about}</p>
          <p>{t.data}</p>
          <p>{t.safety}</p>
          <p><a className="underline" href={`/${locale}/`}>{t.back}</a></p>
        </section>
      </div>
    </main>
  );
}
