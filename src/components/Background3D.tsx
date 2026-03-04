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

// Create realistic F-22 / Su-57 style jet shape
const createJetGeometry = (type: 'f22' | 'su57') => {
  const shape = new THREE.Shape();
  
  if (type === 'f22') {
    // F-22 Raptor style - angular stealth design
    // Nose
    shape.moveTo(3.0, 0);
    shape.lineTo(2.4, 0.12);
    shape.lineTo(1.8, 0.22);
    // Canopy bump
    shape.lineTo(1.5, 0.32);
    shape.lineTo(1.2, 0.35);
    shape.lineTo(0.9, 0.30);
    // Fuselage top
    shape.lineTo(0.3, 0.25);
    shape.lineTo(-0.5, 0.22);
    // Twin tails
    shape.lineTo(-0.8, 0.45);
    shape.lineTo(-1.0, 0.5);
    shape.lineTo(-1.1, 0.35);
    shape.lineTo(-1.2, 0.20);
    // Engine nozzles
    shape.lineTo(-1.5, 0.18);
    shape.lineTo(-1.5, -0.18);
    // Bottom mirror
    shape.lineTo(-1.2, -0.20);
    shape.lineTo(-1.1, -0.35);
    shape.lineTo(-1.0, -0.5);
    shape.lineTo(-0.8, -0.45);
    shape.lineTo(-0.5, -0.22);
    shape.lineTo(0.3, -0.25);
    shape.lineTo(0.9, -0.30);
    shape.lineTo(1.2, -0.35);
    shape.lineTo(1.5, -0.32);
    shape.lineTo(1.8, -0.22);
    shape.lineTo(2.4, -0.12);
    shape.closePath();
  } else {
    // Su-57 style - wider, with canards
    shape.moveTo(3.2, 0);
    shape.lineTo(2.5, 0.15);
    shape.lineTo(2.0, 0.25);
    // Canopy
    shape.lineTo(1.6, 0.38);
    shape.lineTo(1.2, 0.40);
    shape.lineTo(0.8, 0.35);
    // Wider fuselage
    shape.lineTo(0.2, 0.30);
    shape.lineTo(-0.4, 0.28);
    // Twin tails (wider spread)
    shape.lineTo(-0.7, 0.55);
    shape.lineTo(-1.0, 0.60);
    shape.lineTo(-1.1, 0.42);
    shape.lineTo(-1.3, 0.25);
    shape.lineTo(-1.6, 0.20);
    shape.lineTo(-1.6, -0.20);
    shape.lineTo(-1.3, -0.25);
    shape.lineTo(-1.1, -0.42);
    shape.lineTo(-1.0, -0.60);
    shape.lineTo(-0.7, -0.55);
    shape.lineTo(-0.4, -0.28);
    shape.lineTo(0.2, -0.30);
    shape.lineTo(0.8, -0.35);
    shape.lineTo(1.2, -0.40);
    shape.lineTo(1.6, -0.38);
    shape.lineTo(2.0, -0.25);
    shape.lineTo(2.5, -0.15);
    shape.closePath();
  }
  return shape;
};

// Delta wing shape
const createWingShape = (type: 'f22' | 'su57') => {
  const shape = new THREE.Shape();
  if (type === 'f22') {
    // Swept delta wings
    shape.moveTo(1.0, 0.22);
    shape.lineTo(0.2, 1.3);
    shape.lineTo(-0.3, 1.1);
    shape.lineTo(-0.8, 0.25);
    shape.lineTo(-0.8, -0.25);
    shape.lineTo(-0.3, -1.1);
    shape.lineTo(0.2, -1.3);
    shape.lineTo(1.0, -0.22);
    shape.closePath();
  } else {
    // Wider Su-57 wings
    shape.moveTo(0.8, 0.28);
    shape.lineTo(-0.1, 1.5);
    shape.lineTo(-0.6, 1.3);
    shape.lineTo(-1.0, 0.30);
    shape.lineTo(-1.0, -0.30);
    shape.lineTo(-0.6, -1.3);
    shape.lineTo(-0.1, -1.5);
    shape.lineTo(0.8, -0.28);
    shape.closePath();
  }
  return shape;
};

// Canard shape for Su-57
const createCanardShape = () => {
  const shape = new THREE.Shape();
  shape.moveTo(2.2, 0.15);
  shape.lineTo(1.8, 0.45);
  shape.lineTo(1.5, 0.35);
  shape.lineTo(1.7, 0.15);
  shape.lineTo(1.7, -0.15);
  shape.lineTo(1.5, -0.35);
  shape.lineTo(1.8, -0.45);
  shape.lineTo(2.2, -0.15);
  shape.closePath();
  return shape;
};

// Missile shape
const MissileTrail = ({ startPos, direction, speed, offset }: { startPos: [number, number, number]; direction: [number, number]; speed: number; offset: number }) => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.elapsedTime;
      const progress = ((t * speed + offset) % 8) / 8; // Loop every 8 seconds
      groupRef.current.position.x = startPos[0] + direction[0] * progress * 25;
      groupRef.current.position.y = startPos[1] + direction[1] * progress * 25;
      // Fade out as it travels
      const opacity = Math.max(0, 0.15 - progress * 0.15);
      groupRef.current.children.forEach(child => {
        if ((child as THREE.Mesh).material) {
          ((child as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = opacity;
        }
      });
    }
  });

  return (
    <group ref={groupRef} position={startPos}>
      {/* Missile body */}
      <mesh>
        <planeGeometry args={[0.6, 0.06]} />
        <meshBasicMaterial color="#CCDDEE" transparent opacity={0.12} />
      </mesh>
      {/* Exhaust flame */}
      <mesh position={[-0.4, 0, 0]}>
        <planeGeometry args={[0.8, 0.04]} />
        <meshBasicMaterial color="#FFB703" transparent opacity={0.08} />
      </mesh>
      {/* Smoke trail */}
      <mesh position={[-1.0, 0, 0]}>
        <planeGeometry args={[1.5, 0.03]} />
        <meshBasicMaterial color="#667788" transparent opacity={0.05} />
      </mesh>
    </group>
  );
};

// Explosion flash
const ExplosionFlash = ({ position, offset }: { position: [number, number, number]; offset: number }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.elapsedTime;
      const cycle = ((t * 0.3 + offset) % 6) / 6;
      // Brief flash
      const flash = cycle < 0.05 ? Math.sin(cycle / 0.05 * Math.PI) * 0.12 : 0;
      const scale = cycle < 0.05 ? 0.5 + cycle * 20 : 0;
      (meshRef.current.material as THREE.MeshBasicMaterial).opacity = flash;
      meshRef.current.scale.setScalar(scale);
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <circleGeometry args={[1, 16]} />
      <meshBasicMaterial color="#FFAA44" transparent opacity={0} side={THREE.DoubleSide} />
    </mesh>
  );
};

// Realistic fighter jets doing dogfight maneuvers
const FighterJets = () => {
  const groupRef = useRef<THREE.Group>(null);

  const f22Shape = useMemo(() => createJetGeometry('f22'), []);
  const f22Wing = useMemo(() => createWingShape('f22'), []);
  const su57Shape = useMemo(() => createJetGeometry('su57'), []);
  const su57Wing = useMemo(() => createWingShape('su57'), []);
  const canardShape = useMemo(() => createCanardShape(), []);

  const jets = useMemo(() => [
    // F-22 pair - chasing
    { type: 'f22' as const, basePos: [-12, 6, -22], scale: 2.8, orbitRadius: 12, orbitSpeed: 0.04, vertSpeed: 0.06, rollSpeed: 0.08, phase: 0 },
    { type: 'f22' as const, basePos: [-8, 4, -20], scale: 2.4, orbitRadius: 10, orbitSpeed: 0.04, vertSpeed: 0.06, rollSpeed: 0.08, phase: 0.8 },
    // Su-57 pair - evading
    { type: 'su57' as const, basePos: [14, -3, -24], scale: 3.0, orbitRadius: 14, orbitSpeed: -0.035, vertSpeed: 0.05, rollSpeed: -0.07, phase: 1.5 },
    { type: 'su57' as const, basePos: [18, -5, -22], scale: 2.6, orbitRadius: 11, orbitSpeed: -0.035, vertSpeed: 0.05, rollSpeed: -0.07, phase: 2.3 },
  ], []);

  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.elapsedTime;
      groupRef.current.children.forEach((jetGroup, i) => {
        if (i >= jets.length) return; // Skip missiles/explosions
        const jet = jets[i];
        // Sweeping orbital maneuver
        const angle = t * jet.orbitSpeed + jet.phase;
        jetGroup.position.x = jet.basePos[0] + Math.sin(angle) * jet.orbitRadius;
        jetGroup.position.y = jet.basePos[1] + Math.sin(t * jet.vertSpeed + jet.phase) * 5;
        // Banking/rolling during turns
        const bankAngle = Math.cos(angle) * 0.3;
        jetGroup.rotation.z = bankAngle + (jet.type === 'f22' ? 0.15 : -0.2);
      });
    }
  });

  return (
    <group ref={groupRef}>
      {jets.map((jet, i) => {
        const shape = jet.type === 'f22' ? f22Shape : su57Shape;
        const wing = jet.type === 'f22' ? f22Wing : su57Wing;
        const bodyColor = jet.type === 'f22' ? '#7A8899' : '#6B7B8B';
        const wingColor = jet.type === 'f22' ? '#8899AA' : '#7A8A9A';
        
        return (
          <group key={i} position={jet.basePos as [number, number, number]} scale={jet.scale}>
            {/* Fuselage */}
            <mesh>
              <shapeGeometry args={[shape]} />
              <meshBasicMaterial color={bodyColor} transparent opacity={0.10} side={THREE.DoubleSide} />
            </mesh>
            {/* Wings */}
            <mesh>
              <shapeGeometry args={[wing]} />
              <meshBasicMaterial color={wingColor} transparent opacity={0.08} side={THREE.DoubleSide} />
            </mesh>
            {/* Canards for Su-57 */}
            {jet.type === 'su57' && (
              <mesh>
                <shapeGeometry args={[canardShape]} />
                <meshBasicMaterial color={wingColor} transparent opacity={0.07} side={THREE.DoubleSide} />
              </mesh>
            )}
            {/* Engine glow */}
            <mesh position={[-1.5, 0.08, 0]}>
              <circleGeometry args={[0.08, 12]} />
              <meshBasicMaterial color="#4488BB" transparent opacity={0.12} />
            </mesh>
            <mesh position={[-1.5, -0.08, 0]}>
              <circleGeometry args={[0.08, 12]} />
              <meshBasicMaterial color="#4488BB" transparent opacity={0.12} />
            </mesh>
            {/* Afterburner trail */}
            <mesh position={[-2.2, 0, 0]}>
              <planeGeometry args={[1.2, 0.04]} />
              <meshBasicMaterial color="#4488BB" transparent opacity={0.06} />
            </mesh>
            {/* Contrails from wingtips */}
            <mesh position={[-0.5, 1.2, 0]}>
              <planeGeometry args={[2.0, 0.015]} />
              <meshBasicMaterial color="#AABBCC" transparent opacity={0.04} />
            </mesh>
            <mesh position={[-0.5, -1.2, 0]}>
              <planeGeometry args={[2.0, 0.015]} />
              <meshBasicMaterial color="#AABBCC" transparent opacity={0.04} />
            </mesh>
          </group>
        );
      })}
      
      {/* Missiles */}
      <MissileTrail startPos={[-10, 5, -21]} direction={[1.2, -0.3]} speed={0.4} offset={0} />
      <MissileTrail startPos={[16, -4, -23]} direction={[-1.0, 0.4]} speed={0.35} offset={3} />
      
      {/* Explosion flashes */}
      <ExplosionFlash position={[8, 2, -22]} offset={0} />
      <ExplosionFlash position={[-3, -1, -20]} offset={3.5} />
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
