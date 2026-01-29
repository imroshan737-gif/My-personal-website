import { useEffect, useRef } from "react";
import * as THREE from "three";

const GoldenBackground: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050505);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 25;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);

    // Cinematic lighting
    const ambientLight = new THREE.AmbientLight(0xffd27d, 0.6);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffc56f, 1.2);
    pointLight.position.set(10, 10, 10);
    scene.add(pointLight);

    // Premium gold material
    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0xffc56f,
      metalness: 0.85,
      roughness: 0.25,
      emissive: new THREE.Color(0x221100),
    });

    // Floating rings
    const rings: THREE.Mesh[] = [];

    for (let i = 0; i < 30; i++) {
      const geometry = new THREE.TorusGeometry(
        Math.random() * 1.2 + 0.4,
        0.08,
        16,
        100
      );

      const ring = new THREE.Mesh(geometry, goldMaterial);

      ring.position.set(
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20
      );

      ring.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );

      scene.add(ring);
      rings.push(ring);
    }

    // Smooth animation loop
    const animate = () => {
      rings.forEach((ring, index) => {
        ring.rotation.x += 0.001 + index * 0.00002;
        ring.rotation.y += 0.001;
        ring.position.y += Math.sin(Date.now() * 0.0003 + index) * 0.002;
      });

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      mountRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="fixed inset-0 -z-10" />;
};

export default GoldenBackground;
