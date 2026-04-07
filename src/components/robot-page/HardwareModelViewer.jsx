import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

const geometryCache = new Map()

async function loadGeometry(geometryUrl, targetRadius) {
  const cacheKey = `${geometryUrl}:${targetRadius}`

  if (!geometryCache.has(cacheKey)) {
    const geometryPromise = fetch(geometryUrl)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Failed to load geometry from ${geometryUrl}`)
        }

        return response.json()
      })
      .then((data) => {
        const geometry = new THREE.BufferGeometry()
        geometry.setAttribute(
          'position',
          new THREE.Float32BufferAttribute(data.positions, 3),
        )
        geometry.setIndex(data.indices)
        geometry.computeVertexNormals()
        geometry.center()
        geometry.computeBoundingSphere()

        const radius = geometry.boundingSphere?.radius || 1
        const normalizedScale = targetRadius / radius

        geometry.scale(normalizedScale, normalizedScale, normalizedScale)
        geometry.computeBoundingSphere()

        return geometry
      })

    geometryCache.set(cacheKey, geometryPromise)
  }

  return geometryCache.get(cacheKey).then((geometry) => geometry.clone())
}

export default function HardwareModelViewer({
  geometryUrl,
  loadingTitle,
  loadingText,
  errorText,
  bottomBadge,
  canvasHeightClass = 'h-[26rem]',
  targetRadius = 4.9,
  cameraPosition = [0, 1.6, 16],
  controlTarget = [0, 0.8, 0],
  minDistance = 8,
  maxDistance = 26,
  modelRotation = [-0.24, 0.68, 0],
  autoRotateSpeed = 0.0022,
  materialColor = 0x97aac5,
  edgeColor = 0x7edcff,
  glowColor = 0x74deff,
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
      30,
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
    controls.enablePan = true
    controls.target.set(...controlTarget)

    scene.add(new THREE.AmbientLight(0xdbe8ff, 1.05))

    const keyLight = new THREE.DirectionalLight(0xcff3ff, 2.2)
    keyLight.position.set(6, 10, 12)
    scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight(0xa789ff, 0.55)
    fillLight.position.set(-8, 3, -6)
    scene.add(fillLight)

    const rimLight = new THREE.PointLight(glowColor, 10, 36, 2)
    rimLight.position.set(0, 3, 10)
    scene.add(rimLight)

    const root = new THREE.Group()
    scene.add(root)

    const platform = new THREE.Mesh(
      new THREE.CylinderGeometry(8.8, 9.8, 0.42, 64),
      new THREE.MeshStandardMaterial({
        color: 0x0d1420,
        roughness: 0.72,
        metalness: 0.16,
      }),
    )
    platform.position.y = -2.7
    root.add(platform)

    const platformGlow = new THREE.Mesh(
      new THREE.RingGeometry(9.3, 10.2, 96),
      new THREE.MeshBasicMaterial({
        color: glowColor,
        transparent: true,
        opacity: 0.16,
        side: THREE.DoubleSide,
      }),
    )
    platformGlow.rotation.x = -Math.PI / 2
    platformGlow.position.y = -2.47
    root.add(platformGlow)

    let frameId = 0
    let disposed = false
    let modelGroup

    loadGeometry(geometryUrl, targetRadius)
      .then((geometry) => {
        if (disposed) {
          geometry.dispose()
          return
        }

        const material = new THREE.MeshPhysicalMaterial({
          color: materialColor,
          roughness: 0.5,
          metalness: 0.12,
          clearcoat: 0.06,
          sheen: 0.08,
        })

        const board = new THREE.Mesh(geometry, material)

        const edges = new THREE.LineSegments(
          new THREE.EdgesGeometry(geometry, 24),
          new THREE.LineBasicMaterial({
            color: edgeColor,
            transparent: true,
            opacity: 0.34,
          }),
        )

        modelGroup = new THREE.Group()
        modelGroup.add(board)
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
      mount.removeChild(renderer.domElement)
    }
  }, [
    autoRotateSpeed,
    cameraPosition,
    controlTarget,
    edgeColor,
    geometryUrl,
    glowColor,
    materialColor,
    maxDistance,
    minDistance,
    modelRotation,
    targetRadius,
  ])

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(10,14,22,0.96),rgba(7,10,16,0.98))] shadow-[0_34px_72px_rgba(0,0,0,0.34)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(116,222,255,0.16),transparent_36%),radial-gradient(circle_at_bottom_right,rgba(167,137,255,0.14),transparent_28%)]" />
      <div className="pointer-events-none absolute inset-5 rounded-[1.5rem] border border-dashed border-white/10" />
      <div ref={mountRef} className={`w-full ${canvasHeightClass}`} />

      {status === 'loading' ? (
        <div className="absolute inset-0 flex items-center justify-center bg-[linear-gradient(180deg,rgba(5,8,14,0.3),rgba(5,8,14,0.6))] backdrop-blur-[1px]">
          <div className="text-center">
            <p
              className="text-[0.68rem] uppercase tracking-[0.28em] text-white/42"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              {loadingTitle}
            </p>
            <p className="mt-3 text-sm text-white/64">{loadingText}</p>
          </div>
        </div>
      ) : null}

      {status === 'error' ? (
        <div className="absolute inset-0 flex items-center justify-center bg-[linear-gradient(180deg,rgba(5,8,14,0.5),rgba(5,8,14,0.82))] px-8 text-center">
          <div>
            <p
              className="text-[0.68rem] uppercase tracking-[0.28em] text-white/42"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              Viewer unavailable
            </p>
            <p className="mt-3 text-base font-medium tracking-[-0.04em] text-white/84">
              {errorText}
            </p>
          </div>
        </div>
      ) : null}

      <div className="pointer-events-none absolute left-5 top-5 rounded-full border border-white/10 bg-[rgba(7,10,16,0.82)] px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.28em] text-white/40 backdrop-blur-md">
        Rotate / pan / zoom
      </div>
      <div className="pointer-events-none absolute bottom-5 right-5 rounded-full border border-white/10 bg-[rgba(7,10,16,0.82)] px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.28em] text-white/40 backdrop-blur-md">
        {bottomBadge}
      </div>
    </div>
  )
}
