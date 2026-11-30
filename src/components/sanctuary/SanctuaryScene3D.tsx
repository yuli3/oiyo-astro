// 2026-11-03: procedural 3D backdrop for the sanctuary temple (CHOSEUN: "산사, 물멍, 불멍, 불꽃놀이, 코스모스 3D로 확장").
// 2026-11-30: the other scenes moved to the photo-real shader renderer (rest/), so this canvas only draws the temple.
// The canvas is decorative: pointer events pass through to the page and it is aria-hidden by the parent.
import { useEffect, useRef, useState, type RefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { AdaptiveDpr, PerformanceMonitor } from '@react-three/drei';
import Temple from './TempleScene';
import type { Spot } from './walk';
import type { SanctuaryScene } from './sounds';

export type Scene3D = SanctuaryScene;

/** Dev-only renderer counts for the canvas inspector (threejs-aaa-graphics-builder budgets). */
function Diagnostics() {
  const { gl } = useThree();
  useFrame(({ clock }) => {
    if (!import.meta.env.DEV || Math.floor(clock.elapsedTime * 2) % 2) return;
    const i = gl.info;
    (window as unknown as Record<string, unknown>).__THREE_GAME_DIAGNOSTICS__ = {
      renderer: { calls: i.render.calls, triangles: i.render.triangles, geometries: i.memory.geometries, textures: i.memory.textures, dpr: gl.getPixelRatio() },
    };
  });
  return null;
}

/** Stop drawing while the tab is hidden or the backdrop is scrolled out of view (saves battery on phones). */
function useVisible(ref: RefObject<HTMLDivElement | null>) {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    let onScreen = true;
    const update = () => setVisible(onScreen && document.visibilityState === 'visible');
    const io = new IntersectionObserver(([e]) => { onScreen = !!e?.isIntersecting; update(); });
    if (ref.current) io.observe(ref.current);
    document.addEventListener('visibilitychange', update);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', update); };
  }, [ref]);
  return visible;
}

export default function SanctuaryScene3D({ scene, lanterns, ring, spot, inside, bows, onArrive }: { scene: Scene3D; lanterns?: number[]; ring?: number; spot?: Spot; inside?: boolean; bows?: number; onArrive?: (spot: Spot) => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const visible = useVisible(wrap);
  // Start at up to 1.5x pixel ratio; drop to 1x if the device can't hold its frame rate, and back up when it recovers.
  const [dpr, setDpr] = useState(1.5);
  return <div ref={wrap} className="absolute inset-0 pointer-events-none"><Canvas
    dpr={[1, dpr]}
    frameloop={visible ? 'always' : 'never'}
    camera={{ position: [0, 2, 8], fov: 50, near: 0.1, far: 200 }}
    gl={{ antialias: true, powerPreference: 'low-power' }}
    className="absolute! inset-0 pointer-events-none"
  >
    <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.5)} />
    <AdaptiveDpr pixelated={false} />
    <Diagnostics />
    {scene === 'temple' && <Temple lanterns={lanterns} ring={ring} spot={spot} inside={inside} bows={bows} onArrive={onArrive} />}
  </Canvas></div>;
}
