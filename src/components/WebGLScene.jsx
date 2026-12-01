import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { motionState } from '../utils/motionState'
import { useMotion } from '../hooks/useMotion'

function makeSprite() {
  const size = 64
  const c = document.createElement('canvas')
  c.width = c.height = size
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.2, 'rgba(255,255,255,0.85)')
  g.addColorStop(0.45, 'rgba(255,255,255,0.25)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}


export default function WebGLScene() {
  const canvasRef = useRef(null)
  const { reduced, isTouch, isMobile } = useMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: !isTouch,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      canvas.style.display = 'none'
      return undefined
    }

    const lite = isTouch || isMobile
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, lite ? 1.25 : 1.75))
    renderer.setClearColor(0x000000, 0)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
    camera.position.z = 9
    const color = new THREE.Color()
    const sprite = makeSprite()
    const disposables = [sprite]
    const additive = { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }

    // ── Hero object ──────────────────────────────────────────
    const hero = new THREE.Group()
    scene.add(hero)

    const icoGeo = new THREE.IcosahedronGeometry(2, lite ? 1 : 2)
    const wireGeo = new THREE.WireframeGeometry(icoGeo)
    const wireMat = new THREE.LineBasicMaterial({ ...additive, opacity: 0.3 })
    hero.add(new THREE.LineSegments(wireGeo, wireMat))

    const vertMat = new THREE.PointsMaterial({ ...additive, size: 0.11, map: sprite, opacity: 0.9 })
    hero.add(new THREE.Points(icoGeo, vertMat))

    const coreGeo = new THREE.IcosahedronGeometry(0.85, 0)
    const coreMat = new THREE.MeshBasicMaterial({ ...additive, wireframe: true, opacity: 0.5 })
    const core = new THREE.Mesh(coreGeo, coreMat)
    hero.add(core)

    const ringGeo = new THREE.TorusGeometry(3.05, 0.006, 6, 180)
    const ringMat = new THREE.MeshBasicMaterial({ ...additive, opacity: 0.35 })
    const ring = new THREE.Mesh(ringGeo, ringMat)
    ring.rotation.x = Math.PI * 0.42
    hero.add(ring)

    const ring2Geo = new THREE.TorusGeometry(3.6, 0.004, 6, 200)
    const ring2Mat = new THREE.MeshBasicMaterial({ ...additive, opacity: 0.22 })
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat)
    ring2.rotation.set(Math.PI * 0.56, 0.35, 0)
    hero.add(ring2)

    const satGeo = new THREE.SphereGeometry(0.05, 12, 12)
    const satMat = new THREE.MeshBasicMaterial({ ...additive, opacity: 1 })
    const sat = new THREE.Mesh(satGeo, satMat)
    ring.add(sat)

    disposables.push(icoGeo, wireGeo, wireMat, vertMat, coreGeo, coreMat, ringGeo, ringMat, ring2Geo, ring2Mat, satGeo, satMat)

    // ── Particles ────────────────────────────────────────────
    const COUNT = lite ? 70 : 200
    const positions = new Float32Array(COUNT * 3)
    const speeds = new Float32Array(COUNT)
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16
      positions[i * 3 + 2] = -Math.random() * 12 + 2
      speeds[i] = 0.3 + Math.random() * 0.9
    }
    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const pMat = new THREE.PointsMaterial({ ...additive, size: lite ? 0.08 : 0.065, map: sprite, opacity: 0.6 })
    const particles = new THREE.Points(pGeo, pMat)
    scene.add(particles)
    disposables.push(pGeo, pMat)

    // ── Layout ───────────────────────────────────────────────
    let w = 0
    let h = 0
    const layout = () => {
      w = window.innerWidth
      h = window.innerHeight
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      const desktop = w >= 1024
      hero.userData = {
        x: desktop ? 3.1 : 0,
        y: desktop ? 0 : 2.2,
        scale: desktop ? 1 : w < 768 ? 0.62 : 0.8,
      }
    }
    layout()
    window.addEventListener('resize', layout)

    // ── Loop ─────────────────────────────────────────────────
    const mouse = { x: 0, y: 0 }
    let raf = 0
    let running = !document.hidden
    let lastScroll = -1
    let lastHue = -1
    const start = performance.now()

    const render = (now) => {
      raf = requestAnimationFrame(render)
      if (!running) return

      // Reduced motion: render only when something visible changed
      if (reduced && lastScroll === motionState.scrollY && lastHue === motionState.hue) return
      lastScroll = motionState.scrollY
      lastHue = motionState.hue

      const t = reduced ? 0 : (now - start) / 1000
      const heroP = Math.min(1, motionState.scrollY / (h * 1.1))
      const v = motionState.velocity

      color.setHSL(motionState.hue / 360, 1, 0.58)
      for (const m of [wireMat, vertMat, coreMat, ringMat, ring2Mat, satMat, pMat]) m.color.copy(color)

      if (!reduced) {
        mouse.x += (motionState.nx - mouse.x) * 0.05
        mouse.y += (motionState.ny - mouse.y) * 0.05
      }

      hero.visible = heroP < 1
      if (hero.visible) {
        const d = hero.userData
        const fade = 1 - heroP
        hero.scale.setScalar(d.scale * (1 - heroP * 0.25))
        hero.position.set(d.x - mouse.x * 0.35, d.y + heroP * 3.4 + mouse.y * 0.25, 0)
        hero.rotation.y = t * 0.12 + mouse.x * 0.45 + heroP * 1.6
        hero.rotation.x = t * 0.05 + mouse.y * 0.3
        core.rotation.set(t * 0.2, -t * 0.4, 0)
        ring.rotation.z = t * 0.15
        ring2.rotation.z = -t * 0.1
        sat.position.set(Math.cos(t * 0.9) * 3.05, Math.sin(t * 0.9) * 3.05, 0)
        wireMat.opacity = 0.3 * fade
        vertMat.opacity = 0.9 * fade
        coreMat.opacity = 0.5 * fade
        ringMat.opacity = 0.35 * fade
        ring2Mat.opacity = 0.22 * fade
        satMat.opacity = fade
      }

      if (!reduced) {
        const arr = pGeo.attributes.position.array
        const sp = motionState.env.particleSpeed
        for (let i = 0; i < COUNT; i++) {
          const iy = i * 3 + 1
          arr[iy] += speeds[i] * 0.004 * sp + v * 0.0035 * speeds[i]
          if (arr[iy] > 8) arr[iy] = -8
          else if (arr[iy] < -8) arr[iy] = 8
        }
        pGeo.attributes.position.needsUpdate = true
        particles.rotation.y = mouse.x * 0.08
        particles.rotation.x = mouse.y * 0.05
      }
      pMat.opacity = motionState.env.particleOpacity

      renderer.render(scene, camera)
    }
    raf = requestAnimationFrame(render)

    const onVisibility = () => {
      running = !document.hidden
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', layout)
      document.removeEventListener('visibilitychange', onVisibility)
      disposables.forEach((d) => d.dispose())
      renderer.dispose()
    }
  }, [reduced, isTouch, isMobile])

  return <canvas ref={canvasRef} className="webgl" aria-hidden="true" />
}
