import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, OrbitControls } from "@react-three/drei";
import { useRef, useMemo, Suspense } from "react";
import * as THREE from "three";

function Bowl({ position, color, accent }: { position: [number, number, number]; color: string; accent: string }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.y = t * 0.25 + position[0];
  });
  return (
    <group ref={ref} position={position}>
      {/* Bowl */}
      <mesh castShadow receiveShadow position={[0, -0.15, 0]}>
        <sphereGeometry args={[0.9, 64, 64, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshPhysicalMaterial color="#0a0a0a" metalness={0.4} roughness={0.25} clearcoat={1} clearcoatRoughness={0.2} />
      </mesh>
      {/* Bowl rim */}
      <mesh position={[0, 0.05, 0]}>
        <torusGeometry args={[0.9, 0.04, 24, 96]} />
        <meshStandardMaterial color={accent} metalness={0.9} roughness={0.2} emissive={accent} emissiveIntensity={0.25} />
      </mesh>
      {/* Food dome */}
      <mesh position={[0, 0.18, 0]}>
        <sphereGeometry args={[0.78, 48, 48, 0, Math.PI * 2, 0, Math.PI / 2.2]} />
        <meshStandardMaterial color={color} roughness={0.7} metalness={0.05} emissive={color} emissiveIntensity={0.12} />
      </mesh>
      {/* Garnish particles */}
      {[...Array(14)].map((_, i) => {
        const a = (i / 14) * Math.PI * 2;
        const r = 0.45 + (i % 3) * 0.08;
        return (
          <mesh key={i} position={[Math.cos(a) * r, 0.32 + (i % 4) * 0.02, Math.sin(a) * r]}>
            <sphereGeometry args={[0.035, 12, 12]} />
            <meshStandardMaterial color={i % 2 ? "#e8b04a" : "#3aa17a"} emissive={i % 2 ? "#e8b04a" : "#3aa17a"} emissiveIntensity={0.4} />
          </mesh>
        );
      })}
    </group>
  );
}

function SteamParticles() {
  const ref = useRef<THREE.Points>(null);
  const count = 120;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 6;
      arr[i * 3 + 1] = Math.random() * 3 - 1;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    const pos = ref.current.geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < count; i++) {
      const y = pos.getY(i) + 0.005;
      pos.setY(i, y > 3 ? -1 : y);
      pos.setX(i, pos.getX(i) + Math.sin(t + i) * 0.0015);
    }
    pos.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#e8b04a" transparent opacity={0.55} sizeAttenuation />
    </points>
  );
}

function Scene({ pointer }: { pointer: { x: number; y: number } }) {
  const group = useRef<THREE.Group>(null);
  useFrame(() => {
    if (!group.current) return;
    group.current.rotation.y += (pointer.x * 0.4 - group.current.rotation.y) * 0.04;
    group.current.rotation.x += (-pointer.y * 0.2 - group.current.rotation.x) * 0.04;
  });

  return (
    <group ref={group}>
      <ambientLight intensity={0.3} />
      <directionalLight position={[3, 4, 2]} intensity={1.4} color="#e8b04a" castShadow />
      <pointLight position={[-3, 2, -2]} intensity={2.5} color="#3aa17a" />
      <pointLight position={[2, -2, 3]} intensity={1.5} color="#e85a2a" />

      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.6}>
        <Bowl position={[-2.2, 0.5, 0]} color="#c44423" accent="#e8b04a" />
      </Float>
      <Float speed={1.1} rotationIntensity={0.3} floatIntensity={0.8}>
        <Bowl position={[0, -0.4, 0.5]} color="#1f6b3a" accent="#e8b04a" />
      </Float>
      <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.5}>
        <Bowl position={[2.2, 0.6, -0.4]} color="#8a3010" accent="#e8b04a" />
      </Float>

      <SteamParticles />
      <Environment preset="sunset" />
    </group>
  );
}

export function Hero3D({ pointer }: { pointer: { x: number; y: number } }) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.6]}
      camera={{ position: [0, 0.3, 6], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      className="!absolute inset-0"
    >
      <Suspense fallback={null}>
        <Scene pointer={pointer} />
        <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
      </Suspense>
    </Canvas>
  );
}
