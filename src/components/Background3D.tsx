import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { EffectComposer, Bloom } from "@react-three/postprocessing";

// Circle particles with varying sizes - positioned to not overlap content
const CircleParticles = ({ count = 150 }) => {
  const points = useRef<THREE.Points>(null);
  
  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 15 + Math.random() * 35;
      const depth = (Math.random() - 0.5) * 60;

      positions[i * 3] = Math.cos(angle) * radius + (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = Math.sin(angle) * radius * 0.6 + (Math.random() - 0.5) * 15;
      positions[i * 3 + 2] = depth;

      const t = Math.random();
      colors[i * 3] = 1.0;
      colors[i * 3 + 1] = 0.72 + t * 0.1;
      colors[i * 3 + 2] = 0.01 + t * 0.39;
    }
    
    return [positions, colors];
  }, [count]);

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.elapsedTime * 0.004;
      points.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.008) * 0.03;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.12} vertexColors transparent opacity={0.7} sizeAttenuation />
    </points>
  );
};

// Floating large circle orbs in the far background
const FloatingOrbs = ({ count = 12 }) => {
  const groupRef = useRef<THREE.Group>(null);
  
  const orbs = useMemo(() => {
    return Array.from({ length: count }, () => ({
      position: [
        (Math.random() - 0.5) * 80,
        (Math.random() - 0.5) * 50,
        -30 - Math.random() * 40,
      ] as [number, number, number],
      scale: 0.5 + Math.random() * 1.5,
      speed: 0.3 + Math.random() * 0.4,
      offset: Math.random() * Math.PI * 2,
    }));
  }, [count]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.children.forEach((child, i) => {
        const orb = orbs[i];
        child.position.y =
          orb.position[1] +
          Math.sin(state.clock.elapsedTime * orb.speed * 0.15 + orb.offset) * 1.2;
        child.position.x =
          orb.position[0] +
          Math.cos(state.clock.elapsedTime * orb.speed * 0.08 + orb.offset) * 0.6;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {orbs.map((orb, i) => (
        <mesh key={i} position={orb.position} scale={orb.scale}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial
            color="#FFB703"
            transparent
            opacity={0.1}
            emissive="#FFD166"
            emissiveIntensity={0.2}
          />
        </mesh>
      ))}
    </group>
  );
};

// Subtle fighter jet silhouette in background
const FighterJetSilhouette = () => {
  return (
    <mesh position={[0, 0, -60]} rotation={[0, Math.PI, 0]}>
      <coneGeometry args={[2, 8, 3]} />
      <meshBasicMaterial color="#111" transparent opacity={0.25} />
    </mesh>
  );
};

// Soft diagonal light streaks
const LightStreaks = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.z = state.clock.elapsedTime * 0.002;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh position={[25, 15, -25]} rotation={[0, 0, Math.PI / 4]}>
        <planeGeometry args={[0.15, 40]} />
        <meshBasicMaterial transparent opacity={0.04} />
      </mesh>
      <mesh position={[-20, -10, -30]} rotation={[0, 0, Math.PI / 5]}>
        <planeGeometry args={[0.1, 30]} />
        <meshBasicMaterial transparent opacity={0.03} />
      </mesh>
    </group>
  );
};

const Scene = () => {
  useFrame(({ camera, clock }) => {
    camera.position.x = Math.sin(clock.elapsedTime * 0.05) * 2;
    camera.position.y = Math.cos(clock.elapsedTime * 0.04) * 1.5;
  });

  return (
    <>
      <fog attach="fog" args={["#05070A", 40, 120]} />

      <ambientLight intensity={0.15} />
      <pointLight position={[20, 20, 20]} intensity={0.4} />

      <CircleParticles count={120} />
      <FloatingOrbs count={10} />
      <LightStreaks />
      <FighterJetSilhouette />

      <EffectComposer>
        <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} height={300} />
      </EffectComposer>
    </>
  );
};

export const Background3D = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 30], fov: 60 }} dpr={[1, 1.5]}>
        <Scene />
      </Canvas>
    </div>
  );
};
