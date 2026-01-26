import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";

const Particles = ({ count = 200 }) => {
  const points = useRef<THREE.Points>(null);
  
  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40;
      
      // Indigo to sky blue gradient
      const t = Math.random();
      colors[i * 3] = 0.3 + t * 0.3;     // R - indigo to blue
      colors[i * 3 + 1] = 0.4 + t * 0.4; // G
      colors[i * 3 + 2] = 0.9 + t * 0.1; // B
    }
    
    return [positions, colors];
  }, [count]);

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.elapsedTime * 0.02;
      points.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.1;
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
        size={0.05}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
};

const GlowingSphere = () => {
  const sphereRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (sphereRef.current) {
      sphereRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 0.3) * 0.15);
    }
  });

  return (
    <mesh ref={sphereRef} position={[0, 0, -8]}>
      <sphereGeometry args={[4, 64, 64]} />
      <meshStandardMaterial
        color="#4f46e5"
        transparent
        opacity={0.08}
        emissive="#6366f1"
        emissiveIntensity={0.15}
      />
    </mesh>
  );
};

const Scene = () => {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={0.4} color="#4f46e5" />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#0ea5e9" />
      <pointLight position={[0, 5, 5]} intensity={0.2} color="#06b6d4" />
      
      <Stars
        radius={80}
        depth={60}
        count={2000}
        factor={4}
        saturation={0.3}
        fade
        speed={0.3}
      />
      
      <Particles count={250} />
      <GlowingSphere />
    </>
  );
};

export const Background3D = () => {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        style={{ background: "transparent" }}
        dpr={[1, 2]}
      >
        <Scene />
      </Canvas>
    </div>
  );
};
