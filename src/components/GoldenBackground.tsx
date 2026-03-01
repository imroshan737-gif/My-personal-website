import { useEffect, useRef } from "react";
import * as THREE from "three";

const GoldenBackground: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050505);
    scene.fog = new THREE.Fog(0x050505, 15, 55);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 22;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffd27d, 0.7);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffc56f, 2, 100);
    pointLight.position.set(12, 12, 12);
    scene.add(pointLight);

    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0xffc56f,
      metalness: 1,
      roughness: 0.2,
      emissive: new THREE.Color(0x332200),
      emissiveIntensity: 0.6,
    });

    const hudGeometry = new THREE.RingGeometry(7, 7.15, 128);
    const hudMaterial = new THREE.MeshBasicMaterial({
      color: 0xffc56f,
      transparent: true,
      opacity: 0.06,
      side: THREE.DoubleSide,
    });

    const hudRing = new THREE.Mesh(hudGeometry, hudMaterial);
    hudRing.rotation.x = Math.PI / 2;
    scene.add(hudRing);

    const rings: THREE.Mesh[] = [];

    for (let i = 0; i < 14; i++) {
      const geometry = new THREE.TorusGeometry(
        0.9 + i * 0.18,
        0.07,
        32,
        220
      );

      const ring = new THREE.Mesh(geometry, goldMaterial);

      const angle = (i / 14) * Math.PI * 2;
      const radius = 7 + i * 0.7;

      ring.position.set(
        Math.cos(angle) * radius,
        (Math.random() - 0.5) * 5,
        Math.sin(angle) * radius - 10
      );

      scene.add(ring);
      rings.push(ring);
    }

    let frameId: number;

    const animate = () => {
      const time = Date.now() * 0.00025;

      camera.position.x = Math.sin(time) * 1.5;
      camera.position.y = Math.cos(time * 0.8) * 1.0;
      camera.lookAt(0, 0, 0);

      rings.forEach((ring, index) => {
        ring.rotation.x += 0.001 + index * 0.00005;
        ring.rotation.y += 0.001;
        ring.position.y += Math.sin(time + index) * 0.004;
      });

      hudRing.rotation.z += 0.0007;

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);

      rings.forEach((ring) => {
        ring.geometry.dispose();
        if (Array.isArray(ring.material)) {
          ring.material.forEach((m) => m.dispose());
        } else {
          ring.material.dispose();
        }
      });

      hudGeometry.dispose();
      hudMaterial.dispose();
      renderer.dispose();
      mountRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="fixed inset-0 -z-10" />;
};

export default GoldenBackground;
