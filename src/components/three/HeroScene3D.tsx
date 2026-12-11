import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Edges, Float } from '@react-three/drei';
import * as THREE from 'three';

export type HeroLens = 'all' | 'web-mobile' | 'cloud' | 'data';

interface SculptureProps {
  lens: HeroLens;
}

const LENS_CONFIG: Record<
  HeroLens,
  {
    plateSpread: number;
    coreScale: number;
    ringTilt: number;
    accentColor: string;
    speed: number;
  }
> = {
  all: {
    plateSpread: 0.44,
    coreScale: 0.72,
    ringTilt: 0.42,
    accentColor: '#7D9B84',
    speed: 0.24,
  },
  'web-mobile': {
    plateSpread: 0.62,
    coreScale: 0.64,
    ringTilt: 0.88,
    accentColor: '#A3BFA9',
    speed: 0.34,
  },
  cloud: {
    plateSpread: 0.72,
    coreScale: 0.78,
    ringTilt: 0.22,
    accentColor: '#8FB097',
    speed: 0.28,
  },
  data: {
    plateSpread: 0.34,
    coreScale: 0.86,
    ringTilt: 1.12,
    accentColor: '#7D9B84',
    speed: 0.38,
  },
};

function ArchitecturalSculpture({ lens }: SculptureProps) {
  const rootRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const plateRefs = useRef<(THREE.Mesh | null)[]>([]);

  const cfg = LENS_CONFIG[lens];

  const particlePositions = useMemo(() => {
    const count = 72;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 2.15 + (i % 4) * 0.14;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi) * 0.82;
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (rootRef.current) {
      const targetRotY = state.pointer.x * 0.38 + t * 0.09;
      const targetRotX = -state.pointer.y * 0.24 + 0.12;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        1 - Math.exp(-3.2 * delta)
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        1 - Math.exp(-3.2 * delta)
      );
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * cfg.speed;
      coreRef.current.rotation.z = Math.sin(t * 0.45) * 0.18;
      const s = THREE.MathUtils.lerp(coreRef.current.scale.x, cfg.coreScale, 1 - Math.exp(-4 * delta));
      coreRef.current.scale.setScalar(s);
    }

    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.18;
      ringARef.current.rotation.x = THREE.MathUtils.lerp(
        ringARef.current.rotation.x,
        Math.PI / 2.6 + cfg.ringTilt * 0.35,
        1 - Math.exp(-3.5 * delta)
      );
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.y -= delta * 0.14;
      ringBRef.current.rotation.x = THREE.MathUtils.lerp(
        ringBRef.current.rotation.x,
        -Math.PI / 3.4 - cfg.ringTilt * 0.28,
        1 - Math.exp(-3.5 * delta)
      );
    }

    const offsets = [-1.5, -0.5, 0.5, 1.5];
    plateRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const targetY = offsets[idx] * cfg.plateSpread;
      mesh.position.y = THREE.MathUtils.lerp(mesh.position.y, targetY, 1 - Math.exp(-4 * delta));
      mesh.rotation.y = Math.sin(t * 0.32 + idx * 0.7) * 0.22 + idx * 0.28;
    });
  });

  const plateSpecs = [
    { width: 2.05, depth: 1.45, color: '#242725', edge: '#7D9B84' },
    { width: 1.72, depth: 1.24, color: '#2C302D', edge: '#A3BFA9' },
    { width: 1.72, depth: 1.24, color: '#282B29', edge: '#A3BFA9' },
    { width: 2.05, depth: 1.45, color: '#222523', edge: '#7D9B84' },
  ];

  return (
    <group ref={rootRef}>
      <Float speed={1.4} rotationIntensity={0.08} floatIntensity={0.28}>
        {/* Central architectural polyhedral core */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[0.85, 0]} />
          <meshStandardMaterial
            color="#202421"
            metalness={0.72}
            roughness={0.28}
          />
          <Edges threshold={12} color={cfg.accentColor} />
        </mesh>

        {/* Four articulated architectural layers (Software / Web / Cloud / Data) */}
        {plateSpecs.map((spec, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              plateRefs.current[idx] = el;
            }}
            position={[0, (idx - 1.5) * 0.44, 0]}
          >
            <boxGeometry args={[spec.width, 0.055, spec.depth]} />
            <meshStandardMaterial
              color={spec.color}
              metalness={0.55}
              roughness={0.42}
              transparent
              opacity={0.86}
            />
            <Edges threshold={15} color={spec.edge} />
          </mesh>
        ))}

        {/* Precision orbital rings */}
        <mesh ref={ringARef} rotation={[Math.PI / 2.6, 0.2, 0]}>
          <torusGeometry args={[1.82, 0.014, 16, 96]} />
          <meshStandardMaterial color="#A3BFA9" metalness={0.8} roughness={0.24} />
        </mesh>

        <mesh ref={ringBRef} rotation={[-Math.PI / 3.4, -0.35, 0]}>
          <torusGeometry args={[2.08, 0.011, 16, 96]} />
          <meshStandardMaterial color="#D8D3C7" metalness={0.65} roughness={0.35} />
        </mesh>

        {/* Minimal coordinate point cloud */}
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[particlePositions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            color="#A3BFA9"
            size={0.032}
            sizeAttenuation
            transparent
            opacity={0.75}
          />
        </points>
      </Float>
    </group>
  );
}

export default function HeroScene3D({ lens }: SculptureProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.35, 5.4], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.75} color="#F4F1EA" />
      <directionalLight position={[5, 6, 4]} intensity={1.8} color="#FAF8F4" />
      <directionalLight position={[-5, -3, -3]} intensity={0.9} color="#7D9B84" />
      <pointLight position={[0, 3.5, 2.5]} intensity={1.1} color="#A3BFA9" />
      <ArchitecturalSculpture lens={lens} />
    </Canvas>
  );
}
