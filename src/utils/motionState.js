import { gsap } from './gsap'

/**
 * Shared, mutable motion state read by animation loops (Three.js, marquee,
 * cursor…). Kept outside React so per-frame reads never cause re-renders.
 */
export const motionState = {
  velocity: 0, // smoothed scroll velocity in px/frame (signed)
  scrollY: 0,
  mouseX: 0,
  mouseY: 0,
  nx: 0, // mouse position normalised to -1…1
  ny: 0,
  hue: 228, // accent hue, animated per section
  env: { particleSpeed: 0.6, particleOpacity: 0.55 },
}

const subscribers = new Set()

/** Subscribe to the smoothed scroll velocity, called every frame. */
export function subscribeVelocity(fn) {
  subscribers.add(fn)
  return () => subscribers.delete(fn)
}

export function initMotionState() {
  let last = window.scrollY
  motionState.mouseX = window.innerWidth / 2
  motionState.mouseY = window.innerHeight / 2

  const onMove = (e) => {
    motionState.mouseX = e.clientX
    motionState.mouseY = e.clientY
    motionState.nx = (e.clientX / window.innerWidth) * 2 - 1
    motionState.ny = (e.clientY / window.innerHeight) * 2 - 1
  }

  const tick = () => {
    const y = window.scrollY
    const raw = gsap.utils.clamp(-90, 90, y - last)
    last = y
    motionState.scrollY = y
    motionState.velocity += (raw - motionState.velocity) * 0.14
    if (Math.abs(motionState.velocity) < 0.005) motionState.velocity = 0
    subscribers.forEach((fn) => fn(motionState.velocity))
  }

  window.addEventListener('pointermove', onMove, { passive: true })
  gsap.ticker.add(tick)
  return () => {
    window.removeEventListener('pointermove', onMove)
    gsap.ticker.remove(tick)
  }
}

/** Smoothly shift the accent hue (one colour identity, small hue range). */
export function setAccent(hue, lightness = 66) {
  const root = document.documentElement
  gsap.to(motionState, {
    hue,
    duration: 1.4,
    ease: 'power2.out',
    overwrite: 'auto',
    onUpdate: () => root.style.setProperty('--ah', motionState.hue.toFixed(1)),
  })
  root.style.setProperty('--al', `${lightness}%`)
}
