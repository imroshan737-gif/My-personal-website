import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const CircleParticles = ({ count = 100 }) => {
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
      points.current.rotation.y = state.clock.elapsedTime * 0.027;
      points.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.045) * 0.075;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
        <bufferAttribute attach="attributes-size" count={count} array={sizes} itemSize={1} />
      </bufferGeometry>
      <pointsMaterial size={0.25} vertexColors transparent opacity={0.95} sizeAttenuation />
    </points>
  );
};

const Scene = () => {
  return (
    <>
      <ambientLight intensity={0.1} />
      <pointLight position={[20, 20, 20]} intensity={0.2} color="#FFB703" />
      <CircleParticles count={100} />
    </>
  );
};

export const Background3D = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      {/* Background jet video - low opacity, hardware-accelerated */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
        style={{
          opacity: 0.15,
          willChange: "auto",
          transform: "translateZ(0)",
        }}
      >
        <source src="/videos/fighter-jet-bg.mp4" type="video/mp4" />
      </video>
      <Canvas
        camera={{ position: [0, 0, 30], fov: 60 }}
        style={{ background: "transparent" }}
        dpr={[1, 1]}
        frameloop="always"
      >
        <Scene />
      </Canvas>
    </div>
  );
};
