import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { ContactShadows, Environment } from '@react-three/drei';
import { OBJLoader } from 'three-stdlib';
import * as THREE from 'three';

type MannequinMeshProps = {
  color: string;
  accent: boolean;
  speed: number;
};

const CAM_FOV = 35;
const CAM_Z = 5.0;
const VISIBLE_HALF = CAM_Z * Math.tan((CAM_FOV * Math.PI) / 360);
const BOTTOM_PADDING = 0.18;
// Geometry is built once at this size; runtime scaling via group.scale keeps prop changes cheap and animatable.
const BASE_HEIGHT = 3.0;
// Higher = snappier convergence. ~6 reaches target in ~0.5s.
const SCALE_LERP = 7;

function useMannequinGeometry(): THREE.BufferGeometry {
  // Use Vite's BASE_URL so the model resolves correctly when the app is
  // served from a subpath (e.g. GitHub Pages project pages at /<repo>/).
  const obj = useLoader(OBJLoader, import.meta.env.BASE_URL + 'models/mannequin.obj') as THREE.Group;
  return useMemo(() => {
    let g: THREE.BufferGeometry | null = null;
    obj.traverse((child) => {
      if (!g && (child as THREE.Mesh).isMesh) {
        g = (child as THREE.Mesh).geometry as THREE.BufferGeometry;
      }
    });
    if (!g) throw new Error('No mesh found in mannequin.obj');
    const clone = (g as THREE.BufferGeometry).clone();
    clone.center();
    clone.computeBoundingBox();
    const size = new THREE.Vector3();
    clone.boundingBox!.getSize(size);
    const scale = BASE_HEIGHT / size.y;
    clone.scale(scale, scale, scale);
    return clone;
  }, [obj]);
}

function MannequinMesh({
  color,
  accent,
  speed,
  targetScale,
  feetY,
}: MannequinMeshProps & { targetScale: number; feetY: number }) {
  const geom = useMannequinGeometry();
  const groupRef = useRef<THREE.Group>(null);
  const currentSpeedRef = useRef(speed);

  useFrame((_, dt) => {
    const g = groupRef.current;
    if (!g) return;
    const k = 1 - Math.exp(-dt * SCALE_LERP);
    currentSpeedRef.current += (speed - currentSpeedRef.current) * k;
    g.rotation.y += dt * currentSpeedRef.current;
    g.scale.setScalar(g.scale.x + (targetScale - g.scale.x) * k);
  });

  return (
    <group ref={groupRef} position={[0, feetY, 0]} scale={targetScale}>
      <mesh geometry={geom} position={[0, BASE_HEIGHT / 2, 0]} castShadow>
        <meshPhysicalMaterial
          color={color}
          roughness={accent ? 0.22 : 0.32}
          metalness={accent ? 0.4 : 0.12}
          clearcoat={1}
          clearcoatRoughness={0.08}
          reflectivity={0.55}
          sheen={0.3}
          sheenColor={new THREE.Color(color).offsetHSL(0, -0.1, 0.2)}
        />
      </mesh>
    </group>
  );
}

type StageProps = {
  color: string;
  accent?: boolean;
  speed?: number;
  /** Target rendered height of the figure in world units. */
  figureHeight?: number;
  /** When true, anchor the figure's feet to the bottom of the canvas instead of centering. */
  anchorBottom?: boolean;
};

export function Mannequin3DStage({
  color,
  accent = false,
  speed = 0.6,
  figureHeight = 3.0,
  anchorBottom = false,
}: StageProps) {
  const targetScale = figureHeight / BASE_HEIGHT;
  const feetY = anchorBottom
    ? -VISIBLE_HALF + BOTTOM_PADDING
    : -figureHeight / 2;
  return (
    <Canvas
      camera={{ position: [0, 0, CAM_Z], fov: CAM_FOV }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 4, 2]} intensity={1.0} />
      <directionalLight position={[-3, 2, -2]} intensity={0.45} />
      <Suspense fallback={null}>
        <MannequinMesh
          color={color}
          accent={accent}
          speed={speed}
          targetScale={targetScale}
          feetY={feetY}
        />
        <ContactShadows
          position={[0, feetY, 0]}
          opacity={0.32}
          scale={Math.max(3, BASE_HEIGHT)}
          blur={2.4}
          far={2}
        />
        <Environment preset="studio" />
      </Suspense>
    </Canvas>
  );
}
