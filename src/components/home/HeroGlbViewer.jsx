import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export function HeroGlbViewer({ glbUrl = '/models/hero-founder.glb', mouseRef, fallbackSrc }) {
  const containerRef = useRef(null);
  const [hasModel, setHasModel] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let disposed = false;
    let rafId = 0;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0.35, 3.6);

    // Crisp 3-point studio lighting
    const hemi = new THREE.HemisphereLight(0xffffff, 0xdbeafe, 0.95);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
    keyLight.position.set(2.4, 3.6, 3.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x00b4ff, 1.35);
    rimLight.position.set(-2.8, 2.2, -2.2);
    scene.add(rimLight);

    const mintFill = new THREE.DirectionalLight(0x00e5a3, 0.75);
    mintFill.position.set(2.2, 0.8, -2.0);
    scene.add(mintFill);

    const pivot = new THREE.Group();
    scene.add(pivot);

    let mixer = null;
    const clock = new THREE.Clock();

    const resize = () => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();
    window.addEventListener('resize', resize);

    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');

    const loader = new GLTFLoader();
    loader.setDRACOLoader(dracoLoader);

    loader.load(
      glbUrl,
      (gltf) => {
        if (disposed) return;
        const model = gltf.scene;

        // Normalize model size & center cleanly
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 2.15 / maxDim;

        model.scale.setScalar(scale);
        model.position.set(
          -center.x * scale,
          -center.y * scale + 0.08,
          -center.z * scale
        );
        pivot.add(model);

        if (gltf.animations && gltf.animations.length > 0) {
          mixer = new THREE.AnimationMixer(model);
          const idleClip =
            gltf.animations.find((a) => /idle/i.test(a.name)) || gltf.animations[0];
          mixer.clipAction(idleClip).play();
        }
        setHasModel(true);
      },
      undefined,
      () => {
        if (!disposed) setHasModel(false);
      }
    );

    let smoothMx = 0;
    let smoothMy = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, clock.getDelta());
      const t = clock.elapsedTime;

      if (mixer) mixer.update(dt);

      const mx = mouseRef?.current?.x ?? 0;
      const my = mouseRef?.current?.y ?? 0;
      smoothMx += (mx - smoothMx) * 0.08;
      smoothMy += (my - smoothMy) * 0.08;

      pivot.rotation.y = smoothMx * 0.48 + Math.sin(t * 0.55) * 0.08;
      pivot.rotation.x = smoothMy * 0.14;
      pivot.position.y = Math.sin(t * 1.4) * 0.035;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      dracoLoader.dispose();
      pmrem.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [glbUrl, mouseRef]);

  if (!hasModel && fallbackSrc) {
    return <img src={fallbackSrc} alt="" fetchPriority="high" decoding="async" />;
  }

  return <div ref={containerRef} className="hero-glb-stage" aria-hidden="true" />;
}
