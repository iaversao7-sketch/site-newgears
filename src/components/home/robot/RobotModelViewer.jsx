import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const robotModelCache = new Map();

function loadRobotModel(modelSrc) {
  if (!robotModelCache.has(modelSrc)) {
    const loader = new GLTFLoader();
    const modelPromise = new Promise((resolve, reject) => {
      loader.load(modelSrc, resolve, undefined, reject);
    });

    robotModelCache.set(modelSrc, modelPromise);
  }

  return robotModelCache.get(modelSrc);
}

function prepareRobotScene(modelScene) {
  const model = modelScene.clone(true);

  model.traverse((object) => {
    if (!object.isMesh) {
      return;
    }

    object.castShadow = true;
    object.receiveShadow = true;

    const materials = Array.isArray(object.material)
      ? object.material
      : [object.material];

    materials.filter(Boolean).forEach((material) => {
      material.side = THREE.DoubleSide;

      if ('envMapIntensity' in material) {
        material.envMapIntensity = 1.45;
      }

      if ('roughness' in material) {
        material.roughness = Math.min(material.roughness ?? 0.55, 0.7);
      }

      material.needsUpdate = true;
    });
  });

  const box = new THREE.Box3().setFromObject(model);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  const maxDimension = Math.max(size.x, size.y, size.z) || 1;
  const scale = 3.75 / maxDimension;

  model.scale.setScalar(scale);
  model.position.set(
    -center.x * scale,
    -center.y * scale + 0.18,
    -center.z * scale,
  );
  model.rotation.set(-0.12, -0.58, 0);

  return model;
}

export default function RobotModelViewer({
  modelSrc,
  alt,
  viewerHeight = '18rem',
  onOpenStudio,
  showExpandButton = true,
}) {
  const mountRef = useRef(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const mount = mountRef.current;

    if (!mount) {
      return undefined;
    }

    let frameId = 0;
    let disposed = false;
    let robotModel;

    const scene = new THREE.Scene();
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(4.3, 2.55, 7.8);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.065;
    controls.enablePan = false;
    controls.minDistance = 4.6;
    controls.maxDistance = 14;
    controls.target.set(0, 0.2, 0);

    scene.add(new THREE.AmbientLight(0xeaf4ff, 1.55));

    const hemiLight = new THREE.HemisphereLight(0xdff2ff, 0x101827, 1.2);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.4);
    keyLight.position.set(6, 7, 8);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x9fd9ff, 1.4);
    fillLight.position.set(-5, 3, 4);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0x7edcff, 5.5, 18, 2);
    rimLight.position.set(-3.5, 3.2, 5.2);
    scene.add(rimLight);

    const platform = new THREE.Mesh(
      new THREE.CylinderGeometry(2.85, 3.25, 0.18, 96),
      new THREE.MeshStandardMaterial({
        color: 0x08111c,
        roughness: 0.74,
        metalness: 0.24,
        transparent: true,
        opacity: 0.74,
      }),
    );
    platform.position.y = -1.92;
    platform.userData.generated = true;
    scene.add(platform);

    const platformGlow = new THREE.Mesh(
      new THREE.RingGeometry(2.95, 3.55, 96),
      new THREE.MeshBasicMaterial({
        color: 0x7edcff,
        transparent: true,
        opacity: 0.14,
        side: THREE.DoubleSide,
      }),
    );
    platformGlow.rotation.x = -Math.PI / 2;
    platformGlow.position.y = -1.8;
    platformGlow.userData.generated = true;
    scene.add(platformGlow);

    function resizeRenderer() {
      const width = Math.max(mount.clientWidth, 1);
      const height = Math.max(mount.clientHeight, 1);

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    }

    mount.appendChild(renderer.domElement);
    resizeRenderer();

    const resizeObserver = new ResizeObserver(resizeRenderer);
    resizeObserver.observe(mount);

    loadRobotModel(modelSrc)
      .then((gltf) => {
        if (disposed) {
          return;
        }

        robotModel = prepareRobotScene(gltf.scene);
        scene.add(robotModel);
        setStatus('ready');
      })
      .catch(() => {
        if (!disposed) {
          setStatus('error');
        }
      });

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);

      if (robotModel) {
        robotModel.rotation.y += 0.0016;
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      controls.dispose();

      scene.traverse((object) => {
        if (!object.userData.generated) {
          return;
        }

        if (object.geometry) {
          object.geometry.dispose();
        }

        if (object.material) {
          object.material.dispose();
        }
      });

      renderer.dispose();
      renderer.forceContextLoss();

      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [modelSrc]);

  return (
    <div
      className="relative overflow-hidden rounded-[1.9rem] border border-white/10 bg-[linear-gradient(180deg,rgba(10,14,22,0.92),rgba(6,9,15,0.95))] shadow-[0_34px_82px_rgba(0,0,0,0.44)]"
      style={{ minHeight: viewerHeight }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(108,172,255,0.16),transparent_34%),radial-gradient(circle_at_bottom,rgba(255,255,255,0.06),transparent_24%)]" />
      <div className="pointer-events-none absolute inset-5 rounded-[1.5rem] border border-dashed border-white/10" />

      <div
        ref={mountRef}
        role="img"
        aria-label={alt}
        className="relative z-[1] w-full"
        style={{ height: viewerHeight }}
      />

      {status !== 'error' ? (
        <>
          <div className="pointer-events-none absolute left-4 top-4 z-10 rounded-full border border-white/10 bg-[rgba(8,12,18,0.82)] px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-white/42 backdrop-blur-md">
            Drag to inspect
          </div>
          <div className="pointer-events-none absolute bottom-4 right-4 z-10 rounded-full border border-white/10 bg-[rgba(8,12,18,0.82)] px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-white/42 backdrop-blur-md">
            Scroll to zoom
          </div>
        </>
      ) : null}

      {status === 'ready' && showExpandButton && onOpenStudio ? (
        <button
          type="button"
          onClick={onOpenStudio}
          className="group absolute bottom-4 left-4 z-10 overflow-hidden rounded-full border border-white/12 bg-[rgba(8,12,18,0.84)] px-4 py-2 text-[0.66rem] font-semibold uppercase tracking-[0.28em] text-white/72 shadow-[0_14px_32px_rgba(0,0,0,0.28)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-[rgba(12,18,28,0.92)] hover:text-white"
        >
          <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.1),transparent)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="relative">Open Large View</span>
        </button>
      ) : null}

      {status === 'loading' ? (
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-[linear-gradient(180deg,rgba(7,10,16,0.3),rgba(4,6,10,0.56))] backdrop-blur-[2px]">
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="h-14 w-14 animate-spin rounded-full border border-white/14 border-t-white/72" />
            <div>
              <p className="text-[0.66rem] font-semibold uppercase tracking-[0.28em] text-white/40">
                Loading Model
              </p>
              <p className="mt-2 max-w-[14rem] text-sm leading-6 text-white/58">
                Preparing the interactive 3D view.
              </p>
            </div>
          </div>
        </div>
      ) : null}

      {status === 'error' ? (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-[linear-gradient(180deg,rgba(7,10,16,0.68),rgba(4,6,10,0.88))] px-8 text-center">
          <div>
            <p className="text-[0.66rem] font-semibold uppercase tracking-[0.28em] text-white/40">
              Model unavailable
            </p>
            <p className="mt-3 text-base font-medium tracking-[-0.04em] text-white/86">
              The 3D model could not be rendered in this viewer.
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
