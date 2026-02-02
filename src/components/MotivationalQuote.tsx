import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRef } from "react";

// Motivational quotes with related 3D icon type
const quotes = [
  {
    part1: "Dream big,",
    part2: "execute bigger.",
    icon: "rocket"
  },
  {
    part1: "Code is poetry,",
    part2: "logic is the rhythm.",
    icon: "code"
  },
  {
    part1: "Innovation starts",
    part2: "where comfort ends.",
    icon: "lightbulb"
  },
  {
    part1: "Build the future",
    part2: "you want to see.",
    icon: "cube"
  },
  {
    part1: "Every bug fixed",
    part2: "is a lesson learned.",
    icon: "gear"
  },
  {
    part1: "Think different,",
    part2: "create differently.",
    icon: "star"
  },
  {
    part1: "Small steps lead to",
    part2: "giant leaps.",
    icon: "steps"
  },
  {
    part1: "Persistence beats",
    part2: "talent every time.",
    icon: "diamond"
  }
];

// 3D Icon Components
const RocketIcon = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.5;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh position={[0, 0.3, 0]}>
        <coneGeometry args={[0.3, 0.8, 32]} />
        <meshStandardMaterial color="#FFB703" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, -0.3, 0]}>
        <cylinderGeometry args={[0.3, 0.25, 0.6, 32]} />
        <meshStandardMaterial color="#FFD166" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, -0.7, 0]}>
        <coneGeometry args={[0.15, 0.3, 16]} />
        <meshStandardMaterial color="#FF8C00" emissive="#FF6600" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
};

const CodeIcon = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.5;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh position={[-0.4, 0, 0]} rotation={[0, 0, Math.PI / 6]}>
        <boxGeometry args={[0.08, 0.8, 0.08]} />
        <meshStandardMaterial color="#FFB703" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[-0.4, -0.35, 0]} rotation={[0, 0, -Math.PI / 6]}>
        <boxGeometry args={[0.08, 0.5, 0.08]} />
        <meshStandardMaterial color="#FFB703" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0.4, 0, 0]} rotation={[0, 0, -Math.PI / 6]}>
        <boxGeometry args={[0.08, 0.8, 0.08]} />
        <meshStandardMaterial color="#FFD166" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0.4, -0.35, 0]} rotation={[0, 0, Math.PI / 6]}>
        <boxGeometry args={[0.08, 0.5, 0.08]} />
        <meshStandardMaterial color="#FFD166" metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  );
};

const LightbulbIcon = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      const scale = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.05;
      groupRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group ref={groupRef}>
      <mesh position={[0, 0.2, 0]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial 
          color="#FFD166" 
          transparent 
          opacity={0.9}
          emissive="#FFB703"
          emissiveIntensity={0.4}
        />
      </mesh>
      <mesh position={[0, -0.3, 0]}>
        <cylinderGeometry args={[0.15, 0.2, 0.3, 32]} />
        <meshStandardMaterial color="#888888" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  );
};

const CubeIcon = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.5;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.7;
    }
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[0.7, 0.7, 0.7]} />
      <meshStandardMaterial 
        color="#FFB703" 
        metalness={0.6} 
        roughness={0.3}
        wireframe={false}
      />
    </mesh>
  );
};

const GearIcon = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.8;
    }
  });

  return (
    <mesh ref={meshRef}>
      <torusGeometry args={[0.4, 0.12, 16, 8]} />
      <meshStandardMaterial color="#FFD166" metalness={0.8} roughness={0.2} />
    </mesh>
  );
};

const StarIcon = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.6;
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime) * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.5, 0.6, 5]} />
        <meshStandardMaterial color="#FFB703" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, Math.PI / 5]}>
        <coneGeometry args={[0.5, 0.6, 5]} />
        <meshStandardMaterial color="#FFD166" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
};

const StepsIcon = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.4;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh position={[-0.3, -0.3, 0]}>
        <boxGeometry args={[0.3, 0.2, 0.3]} />
        <meshStandardMaterial color="#FFB703" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.3, 0.2, 0.3]} />
        <meshStandardMaterial color="#FFD166" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0.3, 0.3, 0]}>
        <boxGeometry args={[0.3, 0.2, 0.3]} />
        <meshStandardMaterial color="#FFB703" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
};

const DiamondIcon = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.6;
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.08;
      meshRef.current.scale.setScalar(scale);
    }
  });

  return (
    <mesh ref={meshRef}>
      <octahedronGeometry args={[0.5, 0]} />
      <meshStandardMaterial 
        color="#FFD166" 
        metalness={0.9} 
        roughness={0.1}
        emissive="#FFB703"
        emissiveIntensity={0.2}
      />
    </mesh>
  );
};

const Icon3D = ({ type }: { type: string }) => {
  const iconMap: Record<string, JSX.Element> = {
    rocket: <RocketIcon />,
    code: <CodeIcon />,
    lightbulb: <LightbulbIcon />,
    cube: <CubeIcon />,
    gear: <GearIcon />,
    star: <StarIcon />,
    steps: <StepsIcon />,
    diamond: <DiamondIcon />,
  };

  return (
    <Canvas
      camera={{ position: [0, 0, 3], fov: 50 }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#FFB703" />
      <pointLight position={[-5, -5, -5]} intensity={0.5} color="#FFD166" />
      {iconMap[type] || <CubeIcon />}
    </Canvas>
  );
};

// Typewriter effect component
const TypewriterText = ({ text, onComplete }: { text: string; onComplete?: () => void }) => {
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setDisplayedText("");
    setCurrentIndex(0);
  }, [text]);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 80);
      return () => clearTimeout(timeout);
    } else if (onComplete) {
      onComplete();
    }
  }, [currentIndex, text, onComplete]);

  return (
    <span className="gradient-text">
      {displayedText}
      <span className="animate-pulse text-primary">|</span>
    </span>
  );
};

export const MotivationalQuote = () => {
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(() => {
    // Random quote on initial load
    return Math.floor(Math.random() * quotes.length);
  });
  const [isTyping, setIsTyping] = useState(true);

  const changeQuote = useCallback(() => {
    setIsTyping(true);
    setCurrentQuoteIndex(prev => (prev + 1) % quotes.length);
  }, []);

  // Change quote every 60 seconds
  useEffect(() => {
    const interval = setInterval(changeQuote, 60000);
    return () => clearInterval(interval);
  }, [changeQuote]);

  // Change quote when component remounts (user returns to page)
  useEffect(() => {
    setCurrentQuoteIndex(Math.floor(Math.random() * quotes.length));
  }, []);

  const currentQuote = quotes[currentQuoteIndex];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1.0 }}
      className="flex items-center justify-center gap-6 mt-12 mb-8"
    >
      {/* Quote Text */}
      <div className="text-center max-w-2xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuoteIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
            className="text-2xl sm:text-3xl md:text-4xl font-bold leading-relaxed"
          >
            <span className="text-foreground">{currentQuote.part1} </span>
            <TypewriterText 
              text={currentQuote.part2} 
              onComplete={() => setIsTyping(false)}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 3D Icon */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuote.icon}
          initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          exit={{ opacity: 0, scale: 0.8, rotateY: 90 }}
          transition={{ duration: 0.6 }}
          className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 flex-shrink-0"
        >
          <Icon3D type={currentQuote.icon} />
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};
