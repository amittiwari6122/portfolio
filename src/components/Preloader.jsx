import { useRef } from 'react'
import { gsap, useGSAP } from '../utils/gsap'
import { useMotion } from '../hooks/useMotion'
import { site } from '../data/site'
import SplitText from './SplitText'


export default function Preloader({ onReveal, onComplete }) {
  const ref = useRef(null)
  const countRef = useRef(null)
  const { reduced, lock, unlock } = useMotion()

  useGSAP(
    () => {
      lock()
      const finish = () => {
        unlock()
        onComplete?.()
      }

      if (reduced) {
        countRef.current.textContent = '100'
        gsap.timeline({ onComplete: finish })
          .add(() => onReveal?.(), 0.2)
          .to(ref.current, { autoAlpha: 0, duration: 0.4 }, 0.2)
        return
      }

      const counter = { v: 0 }
      const chars = ref.current.querySelectorAll('.pl-name .char')
      const tl = gsap.timeline({ onComplete: finish })

      tl.from(chars, { yPercent: 120, opacity: 0, duration: 0.9, ease: 'power4.out', stagger: 0.035 }, 0)
        .from('.pl-meta > *', { opacity: 0, y: 12, duration: 0.6, stagger: 0.08 }, 0.2)
        .to(
          counter,
          {
            v: 100,
            duration: 1.35,
            ease: 'power2.inOut',
            onUpdate: () => {
              countRef.current.textContent = String(Math.round(counter.v)).padStart(2, '0')
            },
          },
          0.1,
        )
        .to('.pl-bar-fill', { scaleX: 1, duration: 1.35, ease: 'power2.inOut' }, 0.1)
        .to(chars, { yPercent: -120, opacity: 0, duration: 0.55, ease: 'power3.in', stagger: 0.02 }, 1.45)
        .to('.pl-meta, .pl-count', { opacity: 0, y: -16, duration: 0.45, ease: 'power3.in' }, 1.45)
        .add(() => onReveal?.(), 1.75)
        .to(ref.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.85, ease: 'expo.inOut' }, 1.55)
    },
    { scope: ref },
  )

  return (
    <div className="preloader" ref={ref} role="status" aria-live="polite" aria-label="Loading portfolio">
      <div className="pl-center">
        <SplitText as="p" className="pl-name" text={site.name.toUpperCase()} />
      </div>
      <div className="pl-meta">
        <span>{site.roles[0]}</span>
        <span>{site.roles[1]}</span>
      </div>
      <div className="pl-count" aria-hidden="true">
        <span ref={countRef}>00</span>
      </div>
      <div className="pl-bar" aria-hidden="true">
        <span className="pl-bar-fill" />
      </div>
    </div>
  )
}
