import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";

// Small circle particles with amber/gold tones
const Particles = ({ count = 300 }) => {
  const points = useRef<THREE.Points>(null);
  
  const [positions, colors, sizes] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      // Spread particles across a larger area
      positions[i * 3] = (Math.random() - 0.5) * 50;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 50;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 50;
      
      // Amber to gold gradient (#FFB703 → #FFD166)
      const t = Math.random();
      colors[i * 3] = 1.0;                    // R - full red for amber
      colors[i * 3 + 1] = 0.72 + t * 0.1;     // G - amber to gold
      colors[i * 3 + 2] = 0.01 + t * 0.39;    // B - slight blue for gold tint
      
      // Varying sizes for depth
      sizes[i] = 0.02 + Math.random() * 0.04;
    }
    
    return [positions, colors, sizes];
  }, [count]);

  useFrame((state) => {
    if (points.current) {
      // Faster rotation for more dynamic feel
      points.current.rotation.y = state.clock.elapsedTime * 0.04;
      points.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.15;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
};

// Subtle ambient glow sphere with warm amber
const GlowingSphere = () => {
  const sphereRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (sphereRef.current) {
      // Slow, subtle pulsing
      sphereRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 0.2) * 0.1);
    }
  });

  return (
    <mesh ref={sphereRef} position={[0, 0, -12]}>
      <sphereGeometry args={[5, 64, 64]} />
      <meshStandardMaterial
        color="#FFB703"
        transparent
        opacity={0.04}
        emissive="#FFD166"
        emissiveIntensity={0.08}
      />
    </mesh>
  );
};

// Soft diagonal light streaks
const LightStreaks = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.z = state.clock.elapsedTime * 0.01;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh position={[8, 5, -15]} rotation={[0, 0, Math.PI / 4]}>
        <planeGeometry args={[0.1, 20]} />
        <meshBasicMaterial color="#FFB703" transparent opacity={0.02} />
      </mesh>
      <mesh position={[-6, -3, -18]} rotation={[0, 0, Math.PI / 6]}>
        <planeGeometry args={[0.08, 15]} />
        <meshBasicMaterial color="#FFD166" transparent opacity={0.015} />
      </mesh>
    </group>
  );
};

const Scene = () => {
  return (
    <>
      {/* Warm ambient lighting */}
      <ambientLight intensity={0.15} />
      <pointLight position={[10, 10, 10]} intensity={0.3} color="#FFB703" />
      <pointLight position={[-10, -10, -10]} intensity={0.2} color="#FFD166" />
      <pointLight position={[0, 5, 5]} intensity={0.15} color="#FFC233" />
      
      {/* Distant stars with very low opacity */}
      <Stars
        radius={100}
        depth={80}
        count={1500}
        factor={3}
        saturation={0.1}
        fade
        speed={0.2}
      />
      
      <Particles count={350} />
      <GlowingSphere />
      <LightStreaks />
    </>
  );
};

export const Background3D = () => {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 55 }}
        style={{ background: "linear-gradient(135deg, #05070A 0%, #0A1220 50%, #05070A 100%)" }}
        dpr={[1, 2]}
      >
        <Scene />
      </Canvas>
    </div>
  );
};
