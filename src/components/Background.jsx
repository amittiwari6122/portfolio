import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../utils/gsap'
import { motionState, setAccent } from '../utils/motionState'


const ENV = {
  home: { hue: 350, light: 58, grid: 0.1, depth: 0, a: [-18, -24], b: [58, 34], speed: 0.6, op: 0.55 },
  about: { hue: 351, light: 58, grid: 0.14, depth: 0.1, a: [-6, 10], b: [62, -10], speed: 1.15, op: 0.7 },
  skills: { hue: 353, light: 64, grid: 0.3, depth: 0.15, a: [30, -20], b: [-20, 40], speed: 0.9, op: 0.6 },
  experience: { hue: 353, light: 60, grid: 0.18, depth: 0.25, a: [-24, 30], b: [48, 0], speed: 0.8, op: 0.55 },
  projects: { hue: 356, light: 56, grid: 0.07, depth: 0.6, a: [10, 40], b: [-30, -20], speed: 0.45, op: 0.4 },
  achievements: { hue: 355, light: 58, grid: 0.16, depth: 0.35, a: [-30, 0], b: [40, 30], speed: 0.9, op: 0.6 },
  education: { hue: 354, light: 58, grid: 0.12, depth: 0.3, a: [20, -10], b: [-10, 40], speed: 0.8, op: 0.55 },
  contact: { hue: 358, light: 62, grid: 0.12, depth: 0.15, a: [0, 26], b: [20, -30], speed: 1.4, op: 0.85 },
}

export default function Background() {
  const ref = useRef(null)

  useGSAP(
    () => {
      const root = ref.current
      const grid = root.querySelector('.env-grid')
      const depth = root.querySelector('.env-depth')
      const glowA = root.querySelector('.env-glow--a')
      const glowB = root.querySelector('.env-glow--b')

      const apply = (key) => {
        const e = ENV[key]
        if (!e) return
        gsap.to(grid, { opacity: e.grid, duration: 1.4, ease: 'power2.out', overwrite: 'auto' })
        gsap.to(depth, { opacity: e.depth, duration: 1.6, ease: 'power2.out', overwrite: 'auto' })
        gsap.to(glowA, { xPercent: e.a[0], yPercent: e.a[1], duration: 2.4, ease: 'power3.out', overwrite: 'auto' })
        gsap.to(glowB, { xPercent: e.b[0], yPercent: e.b[1], duration: 2.4, ease: 'power3.out', overwrite: 'auto' })
        gsap.to(motionState.env, { particleSpeed: e.speed, particleOpacity: e.op, duration: 1.6, overwrite: 'auto' })
        setAccent(e.hue, e.light)
      }

      Object.keys(ENV).forEach((key) => {
        const el = document.getElementById(key)
        if (!el) return
        ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 55%',
          refreshPriority: -1,
          onToggle: (self) => self.isActive && apply(key),
        })
      })
      apply('home')

      // Grid slowly scales with overall progress, giving a sense of travel
      gsap.to(grid, {
        scale: 1.25,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: true },
      })
    },
    { scope: ref },
  )

  return (
    <div className="env" ref={ref} aria-hidden="true">
      <div className="env-glow env-glow--a">
        <span />
      </div>
      <div className="env-glow env-glow--b">
        <span />
      </div>
      <div className="env-grid" />
      <div className="env-depth" />
      <div className="env-noise" />
    </div>
  )
}
