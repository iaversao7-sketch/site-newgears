import { useEffect, useRef } from 'react';

const brandColors = {
  violet: 0x8b2fc9,
  magenta: 0xa040d0,
  purple: 0x7030b0,
  electricBlue: 0x3366dd,
  icyBlue: 0x5588ee,
  deepPurple: 0x5020a0,
  midPurple: 0x9040cc,
  blueViolet: 0x6644cc,
};

const STROKE = 3;

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutQuart(t) {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

function easeOutBack(t) {
  const c1 = 1.1;

  return 1 + (c1 + 1) * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

function fillRect(points, x0, y0, width, height) {
  for (let x = x0; x < x0 + width; x += 1) {
    for (let y = y0; y < y0 + height; y += 1) {
      points.add(`${x},${y}`);
    }
  }
}

function makeLetterN() {
  const points = new Set();

  fillRect(points, 0, 0, STROKE, 9);
  fillRect(points, 6, 0, STROKE, 9);

  for (let i = 0; i < 9; i += 1) {
    const column = Math.round((i * 6) / 8);

    fillRect(points, column, i, STROKE, 1);
  }

  return { points, width: 9 };
}

function makeLetterE() {
  const points = new Set();

  fillRect(points, 0, 0, STROKE, 9);
  fillRect(points, STROKE, 0, 6, 2);
  fillRect(points, STROKE, 4, 5, 2);
  fillRect(points, STROKE, 7, 6, 2);

  return { points, width: 9 };
}

function makeLetterW() {
  const points = new Set();

  fillRect(points, 0, 0, STROKE, 9);
  fillRect(points, 9, 0, STROKE, 9);
  fillRect(points, 4, 3, STROKE, 6);
  fillRect(points, STROKE, 7, 2, 2);
  fillRect(points, 7, 7, 2, 2);
  fillRect(points, 2, 5, 2, 2);
  fillRect(points, 7, 5, 2, 2);

  return { points, width: 12 };
}

function makeLetterG() {
  const points = new Set();

  fillRect(points, 0, STROKE, STROKE, 9 - STROKE * 2 + 1);
  fillRect(points, 0, 0, 8, STROKE);
  fillRect(points, 0, 6, 8, STROKE);
  fillRect(points, 6, 4, STROKE, 2);
  fillRect(points, 4, 4, 2, STROKE);

  return { points, width: 9 };
}

function makeLetterA() {
  const points = new Set();

  fillRect(points, 0, STROKE, STROKE, 9 - STROKE);
  fillRect(points, 6, STROKE, STROKE, 9 - STROKE);
  fillRect(points, 0, 0, 9, STROKE);
  fillRect(points, STROKE, 4, 3, STROKE);

  return { points, width: 9 };
}

function makeLetterR() {
  const points = new Set();

  fillRect(points, 0, 0, STROKE, 9);
  fillRect(points, STROKE, 0, 6, 2);
  fillRect(points, 6, 2, STROKE, 2);
  fillRect(points, STROKE, 4, 6, 2);
  fillRect(points, STROKE, 6, STROKE, 1);
  fillRect(points, 4, 7, STROKE, 1);
  fillRect(points, 5, 8, STROKE, 1);

  return { points, width: 9 };
}

function makeLetterS() {
  const points = new Set();

  fillRect(points, 0, 0, 9, 2);
  fillRect(points, 0, 2, STROKE, 2);
  fillRect(points, 0, 4, 9, 2);
  fillRect(points, 6, 6, STROKE, 1);
  fillRect(points, 0, 7, 9, 2);

  return { points, width: 9 };
}

const letterBuilders = {
  N: makeLetterN,
  E: makeLetterE,
  W: makeLetterW,
  G: makeLetterG,
  A: makeLetterA,
  R: makeLetterR,
  S: makeLetterS,
};

function getBrandColor(bias = 0) {
  const purples = [
    brandColors.violet,
    brandColors.magenta,
    brandColors.purple,
    brandColors.deepPurple,
    brandColors.midPurple,
  ];
  const blues = [brandColors.electricBlue, brandColors.icyBlue, brandColors.blueViolet];

  if (Math.random() < 0.25 + bias * 0.45) {
    return blues[Math.floor(Math.random() * blues.length)];
  }

  return purples[Math.floor(Math.random() * purples.length)];
}

function mergeGeometries(THREE, geometries) {
  let totalVertices = 0;
  let totalIndices = 0;

  geometries.forEach((geometry) => {
    totalVertices += geometry.attributes.position.count;
    totalIndices += geometry.index ? geometry.index.count : 0;
  });

  const positions = new Float32Array(totalVertices * 3);
  const normals = new Float32Array(totalVertices * 3);
  const indices = new Uint32Array(totalIndices);

  let vertexOffset = 0;
  let indexOffset = 0;

  geometries.forEach((geometry) => {
    positions.set(geometry.attributes.position.array, vertexOffset * 3);
    normals.set(geometry.attributes.normal.array, vertexOffset * 3);

    if (geometry.index) {
      const geometryIndices = geometry.index.array;

      for (let index = 0; index < geometryIndices.length; index += 1) {
        indices[indexOffset + index] = geometryIndices[index] + vertexOffset;
      }

      indexOffset += geometryIndices.length;
    }

    vertexOffset += geometry.attributes.position.count;
  });

  const merged = new THREE.BufferGeometry();

  merged.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  merged.setIndex(new THREE.BufferAttribute(indices, 1));

  return merged;
}

function buildText(addBrick) {
  const scale = 0.52;
  const zLayers = [0, 0.5, 1];
  const letterGap = 2.5;

  const wordOne = ['N', 'E', 'W'];
  const wordTwo = ['G', 'E', 'A', 'R', 'S'];

  function getWordWidth(word) {
    return word.reduce((total, character, index) => {
      const definition = letterBuilders[character]();
      const gap = index < word.length - 1 ? letterGap / scale : 0;

      return total + definition.width + gap;
    }, 0) * scale;
  }

  function placeWord(word, baseY, biasBase, phase) {
    let currentX = -getWordWidth(word) / 2;

    word.forEach((character, index) => {
      const definition = letterBuilders[character]();
      const bias = biasBase + index * 0.08;

      definition.points.forEach((pointKey) => {
        const [column, row] = pointKey.split(',').map(Number);

        zLayers.forEach((z) => {
          addBrick(
            1,
            1,
            1,
            currentX + column * scale,
            baseY + (8 - row) * scale * 0.95,
            z,
            Math.min(bias, 0.95),
            phase,
          );
        });
      });

      currentX += (definition.width + letterGap / scale) * scale;
    });
  }

  placeWord(wordOne, 2.5, 0.05, 0);
  placeWord(wordTwo, -3.5, 0.4, 1);
}

export default function BrandBuildSection() {
  const sectionRef = useRef(null);
  const fixedStageRef = useRef(null);
  const canvasContainerRef = useRef(null);
  const hintRef = useRef(null);

  useEffect(() => {
    let isDisposed = false;
    let animationFrameId = null;
    let renderer = null;
    let resizeHandler = null;

    const cleanupCallbacks = [];

    async function setupScene() {
      const THREE = await import(
        /* @vite-ignore */ 'https://unpkg.com/three@0.160.0/build/three.module.js'
      );

      if (isDisposed || !canvasContainerRef.current || !sectionRef.current) {
        return;
      }

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        32,
        window.innerWidth / window.innerHeight,
        0.1,
        200,
      );

      const brickGeometryCache = {};
      const cachedGeometries = [];
      const materials = [];
      const allBricks = [];

      let currentScrollProgress = 0;
      let smoothScrollProgress = 0;

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.2;
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';

      canvasContainerRef.current.appendChild(renderer.domElement);

      camera.position.set(0, 0.5, 42);
      camera.lookAt(0, 0, 0);

      scene.add(new THREE.AmbientLight(0x1a1028, 0.5));

      const keyLight = new THREE.DirectionalLight(0xd8ccff, 2);

      keyLight.position.set(8, 15, 12);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(2048, 2048);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 60;
      keyLight.shadow.camera.left = -20;
      keyLight.shadow.camera.right = 20;
      keyLight.shadow.camera.top = 20;
      keyLight.shadow.camera.bottom = -20;
      keyLight.shadow.bias = -0.002;
      scene.add(keyLight);

      const fillLight = new THREE.DirectionalLight(0x6040cc, 0.6);
      fillLight.position.set(-8, 5, -4);
      scene.add(fillLight);

      const rimLight = new THREE.DirectionalLight(0x4488ff, 1);
      rimLight.position.set(-4, 8, -12);
      scene.add(rimLight);

      const topLight = new THREE.DirectionalLight(0x9966ff, 0.5);
      topLight.position.set(0, 18, 0);
      scene.add(topLight);

      const frontFill = new THREE.DirectionalLight(0xccbbff, 0.3);
      frontFill.position.set(0, 2, 15);
      scene.add(frontFill);

      function getBrickGeoKey(width, height, depth) {
        return `${width}_${height}_${depth}`;
      }

      function createBrickMesh(width, height, depth, color) {
        const key = getBrickGeoKey(width, height, depth);

        if (!brickGeometryCache[key]) {
          const unit = 0.48;
          const brickWidth = width * unit;
          const brickHeight = height * unit * 0.48;
          const brickDepth = depth * unit;
          const studRadius = unit * 0.22;
          const studHeight = unit * 0.13;
          const parts = [];

          const body = new THREE.BoxGeometry(brickWidth * 0.98, brickHeight, brickDepth * 0.98);
          body.translate(0, brickHeight / 2, 0);
          parts.push(body);

          const studGeometry = new THREE.CylinderGeometry(studRadius, studRadius, studHeight, 10);

          for (let sx = 0; sx < width; sx += 1) {
            for (let sz = 0; sz < depth; sz += 1) {
              const stud = studGeometry.clone();
              const positionX = -brickWidth / 2 + unit / 2 + sx * unit;
              const positionZ = -brickDepth / 2 + unit / 2 + sz * unit;

              stud.translate(positionX, brickHeight + studHeight / 2, positionZ);
              parts.push(stud);
            }
          }

          const merged = mergeGeometries(THREE, parts);

          brickGeometryCache[key] = merged;
          cachedGeometries.push(merged);
        }

        const material = new THREE.MeshStandardMaterial({
          color,
          roughness: 0.32,
          metalness: 0.06,
        });

        materials.push(material);

        const mesh = new THREE.Mesh(brickGeometryCache[key], material);
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        return mesh;
      }

      function addBrick(width, height, depth, targetX, targetY, targetZ, colorBias, phase) {
        const mesh = createBrickMesh(width, height, depth, getBrandColor(colorBias));
        const spread = 22;
        const startX = (Math.random() - 0.5) * spread;
        const startY = 18 + Math.random() * 25;
        const startZ = (Math.random() - 0.5) * 8;

        mesh.position.set(startX, startY, startZ);
        mesh.rotation.set(
          Math.random() * Math.PI * 2,
          Math.random() * Math.PI * 2,
          Math.random() * Math.PI * 2,
        );

        scene.add(mesh);
        allBricks.push({
          mesh,
          startPos: new THREE.Vector3(startX, startY, startZ),
          targetPos: new THREE.Vector3(targetX, targetY, targetZ),
          startRot: new THREE.Euler(mesh.rotation.x, mesh.rotation.y, mesh.rotation.z),
          phase,
        });
      }

      buildText(addBrick);

      allBricks.forEach((brick) => {
        const base =
          brick.phase === 0 ? 0.05 + Math.random() * 0.15 : 0.2 + Math.random() * 0.2;
        const spread = 0.25 + Math.random() * 0.1;

        brick.scrollStart = base;
        brick.scrollEnd = base + spread;
      });

      function getScrollMetrics() {
        const section = sectionRef.current;

        if (!section) {
          return {
            progress: 0,
            isActive: false,
            stageOpacity: 0,
          };
        }

        const sectionRect = section.getBoundingClientRect();
        const scrollableHeight = section.offsetHeight - window.innerHeight;

        if (scrollableHeight <= 0) {
          return {
            progress: 0,
            isActive: false,
            stageOpacity: 0,
          };
        }

        const isActive = sectionRect.top < window.innerHeight && sectionRect.bottom > 0;
        const enterOpacity = clamp((window.innerHeight - sectionRect.top) / (window.innerHeight * 0.55), 0, 1);
        const exitOpacity = clamp(sectionRect.bottom / (window.innerHeight * 0.8), 0, 1);

        return {
          progress: clamp(-sectionRect.top / scrollableHeight, 0, 1),
          isActive,
          stageOpacity: isActive ? Math.min(enterOpacity, exitOpacity) : 0,
        };
      }

      function updateFromScroll(progress) {
        const cameraProgress = Math.min(progress / 0.3, 1);

        camera.position.z = THREE.MathUtils.lerp(50, 42, easeOutCubic(cameraProgress));
        camera.position.y = THREE.MathUtils.lerp(1.5, 0.3, easeOutCubic(cameraProgress));
        camera.lookAt(0, 0, 0);

        if (hintRef.current) {
          hintRef.current.style.opacity =
            progress > 0.15 ? String(Math.max(0, 1 - (progress - 0.15) / 0.1)) : '1';
        }

        allBricks.forEach((brick) => {
          const { scrollStart, scrollEnd } = brick;

          let t = 0;

          if (progress > scrollStart && progress < scrollEnd) {
            t = (progress - scrollStart) / (scrollEnd - scrollStart);
          } else if (progress >= scrollEnd) {
            t = 1;
          }

          if (t === 0) {
            const preDrift = progress * 6;

            brick.mesh.position.x = brick.startPos.x;
            brick.mesh.position.y = brick.startPos.y - preDrift;
            brick.mesh.position.z = brick.startPos.z;
            brick.mesh.rotation.x = brick.startRot.x + progress * 1.2;
            brick.mesh.rotation.z = brick.startRot.z + progress * 0.8;

            return;
          }

          let positionT = 0;
          let rotationT = 0;

          if (t < 0.3) {
            const stage = t / 0.3;

            positionT = easeInOutQuart(stage) * 0.4;
            rotationT = stage * 0.2;
          } else if (t < 0.75) {
            const stage = (t - 0.3) / 0.45;

            positionT = 0.4 + easeOutCubic(stage) * 0.5;
            rotationT = 0.2 + stage * 0.7;
          } else {
            const stage = (t - 0.75) / 0.25;

            positionT = 0.9 + easeOutBack(stage) * 0.1;
            rotationT = 0.9 + stage * 0.1;
          }

          positionT = Math.min(positionT, 1);
          rotationT = Math.min(rotationT, 1);

          brick.mesh.position.lerpVectors(brick.startPos, brick.targetPos, positionT);

          if (t < 0.4) {
            brick.mesh.position.y += Math.sin(t * Math.PI) * 1.5 * (1 - t);
          }

          brick.mesh.rotation.x = THREE.MathUtils.lerp(brick.startRot.x, 0, rotationT);
          brick.mesh.rotation.y = THREE.MathUtils.lerp(brick.startRot.y, 0, rotationT);
          brick.mesh.rotation.z = THREE.MathUtils.lerp(brick.startRot.z, 0, rotationT);

          if (t > 0.92 && t < 1) {
            const settle = (t - 0.92) / 0.08;
            const vibration = Math.sin(settle * Math.PI * 4) * 0.005 * (1 - settle);

            brick.mesh.position.x += vibration;
            brick.mesh.position.y += vibration * 0.3;
          }
        });
      }

      function animate() {
        animationFrameId = window.requestAnimationFrame(animate);
        const { progress, isActive, stageOpacity } = getScrollMetrics();

        currentScrollProgress = progress;
        smoothScrollProgress += (currentScrollProgress - smoothScrollProgress) * 0.08;

        if (Math.abs(currentScrollProgress - smoothScrollProgress) < 0.0003) {
          smoothScrollProgress = currentScrollProgress;
        }

        if (fixedStageRef.current) {
          fixedStageRef.current.style.opacity = String(stageOpacity);
          fixedStageRef.current.style.visibility = isActive && stageOpacity > 0.02 ? 'visible' : 'hidden';
        }

        updateFromScroll(smoothScrollProgress);
        renderer.render(scene, camera);
      }

      resizeHandler = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      window.addEventListener('resize', resizeHandler);
      cleanupCallbacks.push(() => window.removeEventListener('resize', resizeHandler));

      updateFromScroll(getScrollMetrics().progress);
      animate();

      cleanupCallbacks.push(() => {
        allBricks.forEach((brick) => {
          scene.remove(brick.mesh);
        });

        materials.forEach((material) => material.dispose());
        cachedGeometries.forEach((geometry) => geometry.dispose());

        if (renderer) {
          renderer.dispose();

          if (renderer.domElement.parentNode === canvasContainerRef.current) {
            canvasContainerRef.current.removeChild(renderer.domElement);
          }
        }
      });
    }

    setupScene().catch((error) => {
      console.error('Failed to initialize New Gears brand build scene.', error);
    });

    return () => {
      isDisposed = true;

      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }

      cleanupCallbacks.forEach((callback) => callback());
    };
  }, []);

  return (
    <section
      id="brand-build"
      ref={sectionRef}
      className="relative isolate h-[600vh] bg-[#0a0a0c]"
    >
      <div
        ref={fixedStageRef}
        className="pointer-events-none fixed inset-0 z-40 overflow-hidden bg-[#0a0a0c] opacity-0 transition-opacity duration-300"
      >
        <div ref={canvasContainerRef} className="absolute inset-0" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_16%,rgba(99,114,255,0.11),transparent_24%),radial-gradient(circle_at_22%_82%,rgba(88,144,255,0.08),transparent_20%),radial-gradient(circle_at_74%_22%,rgba(171,90,255,0.08),transparent_24%),linear-gradient(180deg,rgba(10,10,12,0.28),rgba(10,10,12,0)_24%,rgba(10,10,12,0.55)_100%)]" />

        <div
          ref={hintRef}
          className="pointer-events-none absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-[12px] uppercase tracking-[0.26em] text-[#a082ff]/50 transition-opacity duration-700"
          style={{ fontFamily: '"Helvetica Neue", Arial, sans-serif' }}
        >
          <span>Scroll to build</span>
          <span className="h-4 w-4 rotate-45 border-r border-b border-[#a082ff]/40 animate-[scrollPulse_2s_ease-in-out_infinite]" />
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[28vh] bg-gradient-to-b from-transparent via-[#07080b]/92 to-[#050608]" />
      </div>
    </section>
  );
}
