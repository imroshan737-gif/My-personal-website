import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass";

const GoldenBackground: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    /** ---------------- Scene ---------------- */
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050505);

    /** Depth fog for atmosphere */
    scene.fog = new THREE.Fog(0x050505, 20, 60);

    /** ---------------- Camera ---------------- */
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 25;

    /** ---------------- Renderer ---------------- */
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    /** ---------------- HDR Environment ---------------- */
    const rgbeLoader = new RGBELoader();
    rgbeLoader.load(
      "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/venice_sunset_1k.hdr",
      (texture) => {
        texture.mapping = THREE.EquirectangularReflectionMapping;
        scene.environment = texture;
      }
    );

    /** ---------------- Lighting ---------------- */
    const ambientLight = new THREE.AmbientLight(0xffd27d, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffc56f, 1.5, 100);
    pointLight.position.set(10, 10, 10);
    scene.add(pointLight);

    /** ---------------- Premium Gold Material ---------------- */
    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0xffc56f,
      metalness: 1,
      roughness: 0.18,
      emissive: new THREE.Color(0x332200),
      envMapIntensity: 1.5,
    });

    /** ---------------- Fighter-Jet HUD Silhouette ---------------- */
    const hudGeometry = new THREE.RingGeometry(6, 6.2, 64);
    const hudMaterial = new THREE.MeshBasicMaterial({
      color: 0xffc56f,
      transparent: true,
      opacity: 0.08,
      side: THREE.DoubleSide,
    });

    const hudRing = new THREE.Mesh(hudGeometry, hudMaterial);
    hudRing.rotation.x = Math.PI / 2;
    scene.add(hudRing);

    /** ---------------- Floating Rings (reduced, higher quality) ---------------- */
    const rings: THREE.Mesh[] = [];

    for (let i = 0; i < 12; i++) {
      const geometry = new THREE.TorusGeometry(
        0.8 + i * 0.15,
        0.06,
        32,
        200
      );

      const ring = new THREE.Mesh(geometry, goldMaterial);

      const angle = (i / 12) * Math.PI * 2;
      const radius = 8 + i * 0.8;

      ring.position.set(
        Math.cos(angle) * radius,
        (Math.random() - 0.5) * 6,
        Math.sin(angle) * radius - 10
      );

      scene.add(ring);
      rings.push(ring);
    }

    /** ---------------- Post-Processing Bloom ---------------- */
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));

    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.9, // strength
      0.4, // radius
      0.85 // threshold
    );
    composer.addPass(bloomPass);

    /** ---------------- Cinematic Camera Drift ---------------- */
    let frameId: number;

    const animate = () => {
      const time = Date.now() * 0.0002;

      camera.position.x = Math.sin(time) * 1.2;
      camera.position.y = Math.cos(time * 0.7) * 0.8;
      camera.lookAt(0, 0, 0);

      rings.forEach((ring, index) => {
        ring.rotation.x += 0.001 + index * 0.00005;
        ring.rotation.y += 0.0008;
        ring.position.y += Math.sin(time + index) * 0.003;
      });

      hudRing.rotation.z += 0.0005;

      composer.render();
      frameId = requestAnimationFrame(animate);
    };

    animate();

    /** ---------------- Resize Handling ---------------- */
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();

      renderer.setSize(window.innerWidth, window.innerHeight);
      composer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    /** ---------------- Cleanup ---------------- */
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
