import { useRef } from 'react'
import { gsap, useGSAP, MQ } from '../utils/gsap'
import { subscribeVelocity } from '../utils/motionState'
import { marqueeItems } from '../data/skills'

function Row({ items, variant }) {
  const list = (hidden) => (
    <ul className="mq-list" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="mq-item">
          <span>{t}</span>
          <span className="mq-sep" aria-hidden="true" />
        </li>
      ))}
    </ul>
  )
  return (
    <div className={`mq-row mq-row--${variant}`}>
      <div className="mq-track">
        {list(false)}
        {list(true)}
      </div>
    </div>
  )
}


export default function Marquee() {
  const ref = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        const tracks = gsap.utils.toArray('.mq-track')
        const tweens = tracks.map((track, i) =>
          gsap.fromTo(
            track,
            { xPercent: i % 2 ? -50 : 0 },
            { xPercent: i % 2 ? 0 : -50, duration: 36 + i * 8, ease: 'none', repeat: -1 },
          ),
        )
        let hover = 1
        let ts = 1
        const onEnter = () => {
          hover = 0.3
        }
        const onLeave = () => {
          hover = 1
        }
        ref.current.addEventListener('pointerenter', onEnter)
        ref.current.addEventListener('pointerleave', onLeave)
        const unsub = subscribeVelocity((v) => {
          const target = hover * (1 + Math.min(Math.abs(v), 60) / 10)
          ts += (target - ts) * 0.08
          tweens.forEach((t) => t.timeScale(ts))
        })
        const el = ref.current
        return () => {
          unsub()
          el.removeEventListener('pointerenter', onEnter)
          el.removeEventListener('pointerleave', onLeave)
        }
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section className="marquee" ref={ref} aria-label="Technologies">
      <Row items={marqueeItems} variant="solid" />
      <Row items={[...marqueeItems].reverse()} variant="outline" />
    </section>
  )
}
