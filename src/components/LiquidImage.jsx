import { useEffect, useId, useRef } from 'react'
import { gsap, useGSAP, MQ } from '../utils/gsap'
import { LIQUID } from '../utils/shapes'
import { useMotion } from '../hooks/useMotion'

export default function LiquidImage({ src, alt, fallback, className = '' }) {
  const rawId = useId()
  const clipId = `liquid-${rawId.replace(/[^a-zA-Z0-9]/g, '')}`
  const ref = useRef(null)
  const pathRef = useRef(null)
  const mediaRef = useRef(null)
  const ringRef = useRef(null)
  const { reduced, isTouch } = useMotion()

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        const path = pathRef.current
        gsap.set(path, { attr: { d: LIQUID.seed } })
        const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 78%' } })
        tl.to(path, { attr: { d: LIQUID.grow }, duration: 0.9, ease: 'power3.inOut' })
          .to(path, { attr: { d: LIQUID.full }, duration: 1.1, ease: 'expo.out' })
          .from(mediaRef.current, { scale: 1.35, duration: 2, ease: 'expo.out' }, 0)
          .from(ringRef.current, { scale: 0.6, opacity: 0, duration: 1.4, ease: 'expo.out' }, 0.6)

        gsap.fromTo(
          mediaRef.current,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })
      return () => mm.revert()
    },
    { scope: ref },
  )


  useEffect(() => {
    if (reduced || isTouch) return undefined
    const mx = gsap.quickTo(mediaRef.current, 'x', { duration: 1.2, ease: 'power3.out' })
    const my = gsap.quickTo(mediaRef.current, 'y', { duration: 1.2, ease: 'power3.out' })
    const rx = gsap.quickTo(ringRef.current, 'x', { duration: 1.6, ease: 'power3.out' })
    const ry = gsap.quickTo(ringRef.current, 'y', { duration: 1.6, ease: 'power3.out' })
    const onMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      mx(-nx * 26)
      my(-ny * 18)
      rx(nx * 34)
      ry(ny * 26)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduced, isTouch])


  useEffect(() => {
    if (reduced || isTouch) return undefined
    const el = ref.current
    const target = mediaRef.current
    const disp = document.querySelector('#liquid-distort feDisplacementMap')
    const turb = document.querySelector('#liquid-distort feTurbulence')
    if (!disp || !turb) return undefined
    let wobble
    const enter = () => {
      target.style.filter = 'url(#liquid-distort)'
      gsap.to(disp, { attr: { scale: 24 }, duration: 0.8, ease: 'power3.out', overwrite: true })
      wobble = gsap.to(turb, {
        attr: { baseFrequency: '0.018 0.032' },
        duration: 2.4,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })
    }
    const leave = () => {
      wobble?.kill()
      gsap.to(disp, {
        attr: { scale: 0 },
        duration: 0.7,
        ease: 'power3.out',
        overwrite: true,
        onComplete: () => {
          target.style.filter = ''
        },
      })
    }
    el.addEventListener('pointerenter', enter)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointerenter', enter)
      el.removeEventListener('pointerleave', leave)
      wobble?.kill()
    }
  }, [reduced, isTouch])

  return (
    <div className={`liquid ${className}`} ref={ref} data-cursor="image">
      <svg className="liquid-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path ref={pathRef} d={LIQUID.full} />
          </clipPath>
        </defs>
      </svg>
      <span className="liquid-ring" ref={ringRef} aria-hidden="true" />
      <div className="liquid-mask" style={{ clipPath: `url(#${clipId})`, WebkitClipPath: `url(#${clipId})` }}>
        <div className="liquid-media" ref={mediaRef}>
          {src ? <img src={src} alt={alt} loading="lazy" decoding="async" /> : fallback}
        </div>
      </div>
      <span className="liquid-glow" aria-hidden="true" />
    </div>
  )
}
