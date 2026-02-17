import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Circle particles with varying sizes - positioned to not overlap content
const CircleParticles = ({ count = 150 }) => {
  const points = useRef<THREE.Points>(null);
  
  const [positions, colors, sizes] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      // Position particles around the edges, avoiding center content area
      const angle = Math.random() * Math.PI * 2;
      const radius = 15 + Math.random() * 35; // Keep away from center
      
      // Some particles in far depth, some closer but still on edges
      const depth = (Math.random() - 0.5) * 60;
      
      // Create a donut-like distribution to avoid center
      positions[i * 3] = Math.cos(angle) * radius + (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = Math.sin(angle) * radius * 0.6 + (Math.random() - 0.5) * 15;
      positions[i * 3 + 2] = depth;
      
      // Amber to gold gradient
      const t = Math.random();
      colors[i * 3] = 1.0;
      colors[i * 3 + 1] = 0.72 + t * 0.1;
      colors[i * 3 + 2] = 0.01 + t * 0.39;
      
      // Mix of small and large sizes - made bigger
      const isLarge = Math.random() > 0.6;
      sizes[i] = isLarge ? 0.15 + Math.random() * 0.25 : 0.04 + Math.random() * 0.08;
    }
    
    return [positions, colors, sizes];
  }, [count]);

  useFrame((state) => {
    if (points.current) {
      // Very slow smooth orbital motion
      points.current.rotation.y = state.clock.elapsedTime * 0.004;
      points.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.008) * 0.03;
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
        <bufferAttribute
          attach="attributes-size"
          count={count}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.12}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  );
};

// Floating large circle orbs in the far background
const FloatingOrbs = ({ count = 20 }) => {
  const groupRef = useRef<THREE.Group>(null);
  
  const orbs = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 80,
        (Math.random() - 0.5) * 50,
        -30 - Math.random() * 40, // Always behind content
      ] as [number, number, number],
      scale: 0.3 + Math.random() * 1.2,
      speed: 0.5 + Math.random() * 0.5,
      offset: Math.random() * Math.PI * 2,
    }));
  }, [count]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.children.forEach((child, i) => {
        const orb = orbs[i];
        // Very slow floating motion
        child.position.y = orb.position[1] + Math.sin(state.clock.elapsedTime * orb.speed * 0.15 + orb.offset) * 1.2;
        child.position.x = orb.position[0] + Math.cos(state.clock.elapsedTime * orb.speed * 0.08 + orb.offset) * 0.6;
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
            opacity={0.08 + Math.random() * 0.05}
            emissive="#FFD166"
            emissiveIntensity={0.1}
          />
        </mesh>
      ))}
    </group>
  );
};

// Small decorative circles moving slowly
const SmallCircles = ({ count = 80 }) => {
  const groupRef = useRef<THREE.Group>(null);
  
  const circles = useMemo(() => {
    return Array.from({ length: count }, () => ({
      position: [
        (Math.random() - 0.5) * 100,
        (Math.random() - 0.5) * 60,
        -20 - Math.random() * 30,
      ] as [number, number, number],
      scale: 0.05 + Math.random() * 0.15,
      speed: 0.2 + Math.random() * 0.3,
      offset: Math.random() * Math.PI * 2,
    }));
  }, [count]);

  useFrame((state) => {
    if (groupRef.current) {
      // Very slow rotation
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.0015;
      groupRef.current.children.forEach((child, i) => {
        const circle = circles[i];
        // Very slow vertical drift
        child.position.y = circle.position[1] + Math.sin(state.clock.elapsedTime * circle.speed * 0.12 + circle.offset) * 1.5;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {circles.map((circle, i) => (
        <mesh key={i} position={circle.position} scale={circle.scale}>
          <circleGeometry args={[1, 32]} />
          <meshBasicMaterial
            color={i % 2 === 0 ? "#FFB703" : "#FFD166"}
            transparent
            opacity={0.15 + Math.random() * 0.1}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
};

// Soft diagonal light streaks
const LightStreaks = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      // Very slow streak rotation
      groupRef.current.rotation.z = state.clock.elapsedTime * 0.002;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh position={[25, 15, -25]} rotation={[0, 0, Math.PI / 4]}>
        <planeGeometry args={[0.15, 40]} />
        <meshBasicMaterial color="#FFB703" transparent opacity={0.03} />
      </mesh>
      <mesh position={[-20, -10, -30]} rotation={[0, 0, Math.PI / 5]}>
        <planeGeometry args={[0.1, 30]} />
        <meshBasicMaterial color="#FFD166" transparent opacity={0.02} />
      </mesh>
      <mesh position={[30, -20, -35]} rotation={[0, 0, -Math.PI / 6]}>
        <planeGeometry args={[0.12, 35]} />
        <meshBasicMaterial color="#FFB703" transparent opacity={0.025} />
      </mesh>
    </group>
  );
};

const Scene = () => {
  return (
    <>
      {/* Warm ambient lighting */}
      <ambientLight intensity={0.1} />
      <pointLight position={[20, 20, 20]} intensity={0.2} color="#FFB703" />
      <pointLight position={[-20, -20, -20]} intensity={0.15} color="#FFD166" />
      
      {/* Circle particles - main visual element */}
      <CircleParticles count={150} />
      
      {/* Large floating orbs in background */}
      <FloatingOrbs count={15} />
      
      {/* Small decorative circles */}
      <SmallCircles count={60} />
      
      {/* Subtle light streaks */}
      <LightStreaks />
    </>
  );
};

export const Background3D = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 30], fov: 60 }}
        style={{ background: "linear-gradient(135deg, #05070A 0%, #0A1220 50%, #05070A 100%)" }}
        dpr={[1, 1.5]}
      >
        <Scene />
      </Canvas>
    </div>
  );
};
