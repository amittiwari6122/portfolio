import { useRef } from 'react'
import { gsap, useGSAP, MQ } from '../utils/gsap'
import { subscribeVelocity } from '../utils/motionState'
import SplitText from './SplitText'


export default function SectionHeading({ number, label, title, spiral, side = 'left', align = 'left' }) {
  const ref = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        const root = ref.current
        const chars = root.querySelectorAll('.sh-title .char')
        const num = root.querySelector('.sh-number')
        const rule = root.querySelector('.sh-rule')
        const center = (chars.length - 1) / 2
        const spread = window.innerWidth < 768 ? 2.5 : 7

        gsap.from(chars, {
          yPercent: 115,
          opacity: 0,
          duration: 1.1,
          ease: 'power4.out',
          stagger: 0.028,
          scrollTrigger: { trigger: root, start: 'top 85%' },
        })
        gsap.from(root.querySelector('.sh-label'), {
          opacity: 0,
          x: -24,
          duration: 0.9,
          scrollTrigger: { trigger: root, start: 'top 88%' },
        })

        if (num) {
          gsap.fromTo(
            num,
            { scale: 1.35, rotation: -8, opacity: 0, filter: 'blur(14px)' },
            {
              scale: 1,
              rotation: 0,
              opacity: 1,
              filter: 'blur(0px)',
              duration: 1.8,
              ease: 'expo.out',
              scrollTrigger: { trigger: root, start: 'top 85%' },
            },
          )
          gsap.to(num, {
            yPercent: -30,
            ease: 'none',
            scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true },
          })
        }

        // Kinetic distortion: spread → reassemble while the heading travels up the screen
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root, start: 'top 45%', end: 'bottom -15%', scrub: 0.9 },
        })
        tl.to(chars, {
          x: (i) => (i - center) * spread,
          rotation: (i) => (i % 2 ? 3 : -3),
          scaleY: 1.06,
          ease: 'sine.inOut',
        }).to(chars, { x: 0, rotation: 0, scaleY: 1, ease: 'sine.inOut' })

        const setRule = gsap.quickSetter(rule, 'scaleX')
        const unsub = subscribeVelocity((v) => setRule(1 + Math.min(Math.abs(v), 50) / 18))
        return () => unsub()
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <header
      ref={ref}
      className={`sh sh--${align}`}
      data-spiral={spiral || undefined}
      data-spiral-side={spiral ? side : undefined}
    >
      {number && (
        <span className="sh-number" aria-hidden="true">
          <span className="sh-number-inner">{number}</span>
        </span>
      )}
      <p className="sh-label">
        {number && <span className="sh-index">{number}</span>}
        <span className="sh-rule" aria-hidden="true" />
        <span>{label}</span>
      </p>
      <SplitText as="h2" className="sh-title" text={title} />
    </header>
  )
}
