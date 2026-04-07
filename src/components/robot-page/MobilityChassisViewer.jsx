import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js'

const stlGeometryCache = new Map()

async function loadStlGeometry(modelUrl, targetRadius) {
  const cacheKey = `${modelUrl}:${targetRadius}`

  if (!stlGeometryCache.has(cacheKey)) {
    const geometryPromise = new Promise((resolve, reject) => {
      const loader = new STLLoader()

      loader.load(
        modelUrl,
        (geometry) => {
          geometry.computeVertexNormals()
          geometry.center()
          geometry.computeBoundingSphere()

          const radius = geometry.boundingSphere?.radius || 1
          const normalizedScale = targetRadius / radius

          geometry.scale(normalizedScale, normalizedScale, normalizedScale)
          geometry.computeBoundingSphere()

          resolve(geometry)
        },
        undefined,
        reject,
      )
    })

    stlGeometryCache.set(cacheKey, geometryPromise)
  }

  return stlGeometryCache.get(cacheKey).then((geometry) => geometry.clone())
}

export default function MobilityChassisViewer({
  modelUrl,
  loadingTitle = 'Preparing chassis viewer',
  loadingText = 'Loading the drivetrain chassis STL.',
  errorText = 'The chassis STL could not be rendered.',
  bottomBadge = 'Chassis STL',
  canvasHeightClass = 'h-[19rem]',
  targetRadius = 5.8,
  cameraPosition = [0, 2.2, 18.5],
  controlTarget = [0, 0.95, 0],
  minDistance = 9,
  maxDistance = 28,
  modelRotation = [-0.26, 0.5, 0],
  autoRotateSpeed = 0.0014,
  materialColor = 0xa4afbd,
  edgeColor = 0x9bc4e5,
  glowColor = 0xc78648,
}) {
  const mountRef = useRef(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const mount = mountRef.current

    if (!mount) {
      return undefined
    }

    const scene = new THREE.Scene()
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8))
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    mount.appendChild(renderer.domElement)

    const camera = new THREE.PerspectiveCamera(
      28,
      mount.clientWidth / mount.clientHeight,
      0.1,
      200,
    )
    camera.position.set(...cameraPosition)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.06
    controls.minDistance = minDistance
    controls.maxDistance = maxDistance
    controls.enablePan = false
    controls.target.set(...controlTarget)

    scene.add(new THREE.AmbientLight(0xe7efff, 0.92))

    const keyLight = new THREE.DirectionalLight(0xd2f0ff, 1.9)
    keyLight.position.set(8, 10, 12)
    scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight(0xa08cff, 0.32)
    fillLight.position.set(-10, 2, -8)
    scene.add(fillLight)

    const warmRimLight = new THREE.PointLight(glowColor, 9, 34, 2)
    warmRimLight.position.set(0, 1.8, 9)
    scene.add(warmRimLight)

    const coolRimLight = new THREE.PointLight(0x7ad5ff, 7, 34, 2)
    coolRimLight.position.set(-6, 5, 8)
    scene.add(coolRimLight)

    const root = new THREE.Group()
    scene.add(root)

    const platform = new THREE.Mesh(
      new THREE.CylinderGeometry(9.8, 10.8, 0.42, 72),
      new THREE.MeshStandardMaterial({
        color: 0x0c131d,
        roughness: 0.76,
        metalness: 0.16,
      }),
    )
    platform.position.y = -2.9
    root.add(platform)

    const platformGlow = new THREE.Mesh(
      new THREE.RingGeometry(10.15, 11.1, 96),
      new THREE.MeshBasicMaterial({
        color: glowColor,
        transparent: true,
        opacity: 0.12,
        side: THREE.DoubleSide,
      }),
    )
    platformGlow.rotation.x = -Math.PI / 2
    platformGlow.position.y = -2.67
    root.add(platformGlow)

    let frameId = 0
    let disposed = false
    let modelGroup

    loadStlGeometry(modelUrl, targetRadius)
      .then((geometry) => {
        if (disposed) {
          geometry.dispose()
          return
        }

        const shellMaterial = new THREE.MeshPhysicalMaterial({
          color: materialColor,
          roughness: 0.54,
          metalness: 0.2,
          clearcoat: 0.08,
          sheen: 0.04,
        })

        const chassisMesh = new THREE.Mesh(geometry, shellMaterial)

        const edges = new THREE.LineSegments(
          new THREE.EdgesGeometry(geometry, 30),
          new THREE.LineBasicMaterial({
            color: edgeColor,
            transparent: true,
            opacity: 0.28,
          }),
        )

        modelGroup = new THREE.Group()
        modelGroup.add(chassisMesh)
        modelGroup.add(edges)
        modelGroup.rotation.set(...modelRotation)
        root.add(modelGroup)

        setStatus('ready')
      })
      .catch(() => {
        if (!disposed) {
          setStatus('error')
        }
      })

    const animate = () => {
      frameId = window.requestAnimationFrame(animate)

      if (modelGroup) {
        modelGroup.rotation.y += autoRotateSpeed
      }

      controls.update()
      renderer.render(scene, camera)
    }

    animate()

    const handleResize = () => {
      if (!mount) {
        return
      }

      camera.aspect = mount.clientWidth / mount.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(mount.clientWidth, mount.clientHeight)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      disposed = true
      window.removeEventListener('resize', handleResize)
      window.cancelAnimationFrame(frameId)
      controls.dispose()
      renderer.dispose()
      scene.traverse((object) => {
        if (object.geometry) {
          object.geometry.dispose()
        }

        if (object.material) {
          if (Array.isArray(object.material)) {
            object.material.forEach((material) => material.dispose())
          } else {
            object.material.dispose()
          }
        }
      })

      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [
    autoRotateSpeed,
    cameraPosition,
    controlTarget,
    edgeColor,
    errorText,
    glowColor,
    materialColor,
    maxDistance,
    minDistance,
    modelRotation,
    modelUrl,
    targetRadius,
  ])

  return (
    <div className="relative overflow-hidden rounded-[1.65rem] border border-white/10 bg-[linear-gradient(180deg,rgba(10,14,22,0.96),rgba(6,9,14,0.98))] shadow-[0_22px_50px_rgba(0,0,0,0.32)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(126,214,255,0.14),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(199,134,72,0.1),transparent_26%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent_34%)]" />
      <div className="pointer-events-none absolute inset-3 rounded-[1.25rem] border border-dashed border-white/8" />
      <div ref={mountRef} className={`w-full ${canvasHeightClass}`} />

      {status === 'loading' ? (
        <div className="absolute inset-0 flex items-center justify-center bg-[linear-gradient(180deg,rgba(5,8,14,0.36),rgba(5,8,14,0.72))] backdrop-blur-[1px]">
          <div className="text-center">
            <p
              className="text-[0.66rem] uppercase tracking-[0.28em] text-white/42"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              {loadingTitle}
            </p>
            <p className="mt-3 text-sm text-white/62">{loadingText}</p>
          </div>
        </div>
      ) : null}

      {status === 'error' ? (
        <div className="absolute inset-0 flex items-center justify-center bg-[linear-gradient(180deg,rgba(5,8,14,0.52),rgba(5,8,14,0.84))] px-8 text-center">
          <div>
            <p
              className="text-[0.66rem] uppercase tracking-[0.28em] text-white/42"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              Viewer unavailable
            </p>
            <p className="mt-3 text-base font-medium tracking-[-0.04em] text-white/82">
              {errorText}
            </p>
          </div>
        </div>
      ) : null}

      <div className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/10 bg-[rgba(7,10,16,0.82)] px-3 py-1.5 text-[0.58rem] uppercase tracking-[0.24em] text-white/38 backdrop-blur-md">
        Rotate / inspect
      </div>
      {bottomBadge ? (
        <div className="pointer-events-none absolute bottom-4 right-4 rounded-full border border-white/10 bg-[rgba(7,10,16,0.82)] px-3 py-1.5 text-[0.58rem] uppercase tracking-[0.24em] text-white/38 backdrop-blur-md">
          {bottomBadge}
        </div>
      ) : null}
    </div>
  )
}
