import { createContext, useCallback, useContext, useEffect, useMemo, useRef } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '../utils/gsap'
import { useMediaQuery } from './useMediaQuery'

const MotionContext = createContext(null)

/**
 * Provides motion preferences + Lenis smooth scrolling (synced to GSAP's
 * ticker and ScrollTrigger), and helpers to scroll / lock the page.
 */
export function MotionProvider({ children }) {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const isTouch = useMediaQuery('(hover: none), (pointer: coarse)')
  const isMobile = useMediaQuery('(max-width: 767px)')
  const lenisRef = useRef(null)
  const lockCount = useRef(0)

  useEffect(() => {
    if (reduced) return undefined
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis
    if (lockCount.current > 0) lenis.stop()

    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reduced])

  const scrollTo = useCallback(
    (target, opts = {}) => {
      const lenis = lenisRef.current
      if (lenis) {
        lenis.scrollTo(target, { duration: 1.6, force: true, ...opts })
        return
      }
      const behavior = reduced ? 'auto' : 'smooth'
      if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior })
      } else {
        const el = typeof target === 'string' ? document.querySelector(target) : target
        el?.scrollIntoView({ behavior })
      }
    },
    [reduced],
  )

  const lock = useCallback(() => {
    lockCount.current += 1
    lenisRef.current?.stop()
    document.documentElement.classList.add('is-locked')
  }, [])

  const unlock = useCallback(() => {
    lockCount.current = Math.max(0, lockCount.current - 1)
    if (lockCount.current === 0) {
      lenisRef.current?.start()
      document.documentElement.classList.remove('is-locked')
    }
  }, [])

  const value = useMemo(
    () => ({ reduced, isTouch, isMobile, scrollTo, lock, unlock, lenisRef }),
    [reduced, isTouch, isMobile, scrollTo, lock, unlock],
  )

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>
}

export function useMotion() {
  const ctx = useContext(MotionContext)
  if (!ctx) throw new Error('useMotion must be used inside <MotionProvider>')
  return ctx
}
