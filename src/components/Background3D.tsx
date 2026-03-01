import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Circle particles with varying sizes
const CircleParticles = ({ count = 150 }) => {
  const points = useRef<THREE.Points>(null);
  
  const [positions, colors, sizes] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    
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
      
      const isLarge = Math.random() > 0.6;
      sizes[i] = isLarge ? 0.15 + Math.random() * 0.25 : 0.04 + Math.random() * 0.08;
    }
    
    return [positions, colors, sizes];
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
        <bufferAttribute attach="attributes-size" count={count} array={sizes} itemSize={1} />
      </bufferGeometry>
      <pointsMaterial size={0.12} vertexColors transparent opacity={0.7} sizeAttenuation />
    </points>
  );
};

// Floating large circle orbs
const FloatingOrbs = ({ count = 20 }) => {
  const groupRef = useRef<THREE.Group>(null);
  
  const orbs = useMemo(() => {
    return Array.from({ length: count }, () => ({
      position: [
        (Math.random() - 0.5) * 80,
        (Math.random() - 0.5) * 50,
        -30 - Math.random() * 40,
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
          <meshStandardMaterial color="#FFB703" transparent opacity={0.08 + Math.random() * 0.05} emissive="#FFD166" emissiveIntensity={0.1} />
        </mesh>
      ))}
    </group>
  );
};

// Small decorative circles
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
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.0015;
      groupRef.current.children.forEach((child, i) => {
        const circle = circles[i];
        child.position.y = circle.position[1] + Math.sin(state.clock.elapsedTime * circle.speed * 0.12 + circle.offset) * 1.5;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {circles.map((circle, i) => (
        <mesh key={i} position={circle.position} scale={circle.scale}>
          <circleGeometry args={[1, 32]} />
          <meshBasicMaterial color={i % 2 === 0 ? "#FFB703" : "#FFD166"} transparent opacity={0.15 + Math.random() * 0.1} side={THREE.DoubleSide} />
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

// Subtle fighter jet silhouettes in background
const FighterJets = () => {
  const groupRef = useRef<THREE.Group>(null);

  // Create simple jet shape using merged triangles
  const jetShape = useMemo(() => {
    const shape = new THREE.Shape();
    // Fuselage
    shape.moveTo(0, 0);
    shape.lineTo(0.8, 0.15);
    shape.lineTo(2.5, 0.05);
    shape.lineTo(3, 0);
    shape.lineTo(2.5, -0.05);
    shape.lineTo(0.8, -0.15);
    shape.closePath();
    return shape;
  }, []);

  const wingShape = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0.8, 0);
    shape.lineTo(1.6, 0.9);
    shape.lineTo(2.0, 0.7);
    shape.lineTo(1.3, 0);
    shape.lineTo(2.0, -0.7);
    shape.lineTo(1.6, -0.9);
    shape.closePath();
    return shape;
  }, []);

  const jets = useMemo(() => {
    return [
      { pos: [-15, 8, -25] as [number, number, number], rot: 0.2, scale: 4, speed: 0.06 },
      { pos: [-12, 6, -23] as [number, number, number], rot: 0.2, scale: 3.5, speed: 0.06 },
      { pos: [18, -5, -28] as [number, number, number], rot: -0.25, scale: 4.5, speed: 0.05 },
      { pos: [21, -7, -26] as [number, number, number], rot: -0.25, scale: 4, speed: 0.05 },
    ];
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.elapsedTime;
      groupRef.current.children.forEach((jetGroup, i) => {
        const jet = jets[i];
        jetGroup.position.x = jet.pos[0] + Math.sin(t * jet.speed + i * 2) * 10;
        jetGroup.position.y = jet.pos[1] + Math.cos(t * jet.speed * 0.7 + i) * 4;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {jets.map((jet, i) => (
        <group key={i} position={jet.pos} rotation={[0, 0, jet.rot]} scale={jet.scale}>
          <mesh>
            <shapeGeometry args={[jetShape]} />
            <meshBasicMaterial color="#8899AA" transparent opacity={0.12} side={THREE.DoubleSide} />
          </mesh>
          <mesh>
            <shapeGeometry args={[wingShape]} />
            <meshBasicMaterial color="#99AABB" transparent opacity={0.10} side={THREE.DoubleSide} />
          </mesh>
          {/* Exhaust trail */}
          <mesh position={[-0.5, 0, 0]}>
            <planeGeometry args={[1.5, 0.03]} />
            <meshBasicMaterial color="#FFB703" transparent opacity={0.06} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

const Scene = () => {
  return (
    <>
      <ambientLight intensity={0.1} />
      <pointLight position={[20, 20, 20]} intensity={0.2} color="#FFB703" />
      <pointLight position={[-20, -20, -20]} intensity={0.15} color="#FFD166" />
      
      <CircleParticles count={150} />
      <FloatingOrbs count={15} />
      <SmallCircles count={60} />
      <LightStreaks />
      <FighterJets />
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
