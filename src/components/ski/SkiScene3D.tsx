// 실제 지형 스키 3D 장면. 물리는 physics.ts, 지형은 terrain.ts. 카메라는 스키어 뒤를 부드럽게 따라간다.
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sky } from '@react-three/drei';
import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import * as THREE from 'three';
import type { Terrain } from './terrain';
import { stepSkier, type SkiInput, type Skier } from './physics';

export interface Hud { alt: number; kmh: number; t: number }

interface Props {
  terrain: Terrain;
  treeline: number;
  skier: MutableRefObject<Skier | null>;
  input: MutableRefObject<SkiInput>;
  running: boolean;
  onHud: (h: Hud) => void;
  onDone: (s: Skier) => void;
}

function TerrainMesh({ terrain, treeline }: { terrain: Terrain; treeline: number }) {
  const geo = useMemo(() => {
    const { n, size, h, min } = terrain;
    const g = new THREE.PlaneGeometry(size, size, n - 1, n - 1);
    g.rotateX(-Math.PI / 2); // 0행 = 북쪽(-z)
    const pos = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < n * n; i++) pos.setY(i, h[i] - min);
    g.computeVertexNormals();
    const nor = g.attributes.normal as THREE.BufferAttribute;
    const col = new Float32Array(n * n * 3);
    const snow = new THREE.Color('#f4f8ff'), shade = new THREE.Color('#c9d8ee'), rock = new THREE.Color('#5b5550'), forest = new THREE.Color('#5f7468');
    const c = new THREE.Color();
    for (let i = 0; i < n * n; i++) {
      const ny = nor.getY(i), alt = h[i];
      // 45°보다 가파르면 눈이 붙지 않아 바위, 나무 한계선 아래는 눈 덮인 숲 색.
      c.copy(snow).lerp(shade, Math.min(1, (1 - ny) * 2.2));
      if (alt < treeline) c.lerp(forest, Math.min(0.75, (treeline - alt) / 300));
      if (ny < 0.72) c.lerp(rock, Math.min(1, (0.72 - ny) * 6));
      col.set([c.r, c.g, c.b], i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return g;
  }, [terrain, treeline]);
  useEffect(() => () => geo.dispose(), [geo]);
  return (
    <mesh geometry={geo} receiveShadow>
      <meshStandardMaterial vertexColors roughness={0.92} metalness={0} />
    </mesh>
  );
}

// 3D 재질 색은 화면 테마가 아니라 장면 속 물건 색이라 토큰 대신 상수로 둔다.
const PAL = { jacket: '#e0452b', helmet: '#1d2a44', ski: '#1b9aaa', sun: '#fff4e2' } as const;

function SkierBody({ group }: { group: MutableRefObject<THREE.Group | null> }) {
  return (
    <group ref={group}>
      <mesh position={[0, 1.05, 0]} castShadow><capsuleGeometry args={[0.32, 0.8, 6, 12]} /><meshStandardMaterial color={PAL.jacket} /></mesh>
      <mesh position={[0, 1.85, 0]} castShadow><sphereGeometry args={[0.24, 16, 12]} /><meshStandardMaterial color={PAL.helmet} /></mesh>
      <mesh position={[0.1, 0.06, -0.18]} castShadow><boxGeometry args={[1.9, 0.05, 0.12]} /><meshStandardMaterial color={PAL.ski} /></mesh>
      <mesh position={[0.1, 0.06, 0.18]} castShadow><boxGeometry args={[1.9, 0.05, 0.12]} /><meshStandardMaterial color={PAL.ski} /></mesh>
    </group>
  );
}

const TRAIL = 600;

function Rig({ terrain, skier, input, running, onHud, onDone }: Omit<Props, 'treeline'>) {
  const { camera } = useThree();
  const body = useRef<THREE.Group | null>(null);
  const trail = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(TRAIL * 3), 3));
    g.setDrawRange(0, 0);
    return g;
  }, []);
  const trailLine = useMemo(() => new THREE.Line(trail, new THREE.LineBasicMaterial({ color: '#7aa7d9', transparent: true, opacity: 0.8 })), [trail]);
  const trailN = useRef(0), acc = useRef(0), hudT = useRef(0), lean = useRef(0), last = useRef<Skier | null>(null);
  const yOf = (x: number, z: number) => terrain.heightAt(x, z) - terrain.min;

  useEffect(() => () => { trail.dispose(); (trailLine.material as THREE.Material).dispose(); }, [trail, trailLine]);

  useFrame((_, delta) => {
    let s = skier.current;
    if (!s) return;
    if (s !== last.current && s.t === 0) trailN.current = 0; // 새 출발
    if (running && !s.done) {
      acc.current += Math.min(delta, 0.1);
      while (acc.current >= 1 / 60) { s = stepSkier(s, terrain, input.current, 1 / 60); acc.current -= 1 / 60; if (s.done) break; }
      skier.current = s;
      if (s.done) onDone(s);
    }
    last.current = s;
    const y = yOf(s.x, s.z);
    const dx = Math.cos(s.heading), dz = Math.sin(s.heading);
    lean.current += ((running ? -input.current.steer * 0.35 : 0) - lean.current) * 0.15;
    if (body.current) {
      body.current.position.set(s.x, y, s.z);
      body.current.rotation.set(lean.current, -s.heading, 0, 'YXZ');
    }
    // 자취
    const pos = trail.attributes.position as THREE.BufferAttribute;
    const n = trailN.current;
    const lx = n ? pos.getX(n - 1) : NaN, lz = n ? pos.getZ(n - 1) : NaN;
    if (!n || Math.hypot(s.x - lx, s.z - lz) > 4) {
      if (n >= TRAIL) { pos.array.copyWithin(0, 3); trailN.current = TRAIL - 1; }
      pos.setXYZ(trailN.current, s.x, y + 0.15, s.z);
      trailN.current++;
      pos.needsUpdate = true;
      trail.setDrawRange(0, trailN.current);
    }
    // 카메라: 뒤 16m, 위 7m. 땅속으로 들어가지 않게.
    const cx = s.x - dx * 16, cz = s.z - dz * 16;
    const cy = Math.max(y + 7, yOf(cx, cz) + 4);
    const k = 1 - Math.pow(0.02, Math.min(delta, 0.1));
    camera.position.lerp(new THREE.Vector3(cx, cy, cz), k);
    camera.lookAt(s.x + dx * 8, y + 1.5, s.z + dz * 8);
    hudT.current += delta;
    if (hudT.current > 0.15) { hudT.current = 0; onHud({ alt: terrain.heightAt(s.x, s.z), kmh: Math.hypot(s.vx, s.vz) * 3.6, t: s.t }); }
  });

  return (
    <>
      <SkierBody group={body} />
      <primitive object={trailLine} />
    </>
  );
}

export default function SkiScene3D(props: Props) {
  const { terrain } = props;
  return (
    <Canvas dpr={[1, 1.75]} camera={{ fov: 60, near: 0.5, far: terrain.size * 1.6, position: [0, terrain.max - terrain.min + 200, terrain.size / 2] }} gl={{ antialias: true }} shadows={false}>
      <color attach="background" args={['#bcd7f2']} />
      <fog attach="fog" args={['#cfe1f5', terrain.size * 0.12, terrain.size * 0.95]} />
      <Sky distance={terrain.size * 3} sunPosition={[0.6, 0.35, 0.4]} turbidity={2.5} rayleigh={0.6} />
      <hemisphereLight args={['#e4efff', '#9aa6b8', 1.0]} />
      <directionalLight position={[terrain.size * 0.5, terrain.size * 0.8, terrain.size * 0.7]} intensity={2.4} color={PAL.sun} />
      <TerrainMesh terrain={terrain} treeline={props.treeline} />
      <Rig {...props} />
    </Canvas>
  );
}
