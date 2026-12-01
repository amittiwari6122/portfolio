import { useRef } from 'react'
import { gsap, useGSAP, MQ } from '../utils/gsap'
import { achievements } from '../data/achievements'
import SectionHeading from './SectionHeading'

export default function Achievements() {
  const ref = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        gsap.from('.stat-rule', {
          scaleX: 0,
          duration: 1.4,
          ease: 'expo.out',
          stagger: 0.1,
          scrollTrigger: { trigger: '.stats', start: 'top 80%' },
        })
        gsap.utils.toArray('.stat').forEach((stat, i) => {
          const num = stat.querySelector('[data-count]')
          const tl = gsap.timeline({ scrollTrigger: { trigger: '.stats', start: 'top 78%' }, delay: i * 0.1 })
          tl.from(stat.querySelectorAll('.stat-reveal'), { y: 30, opacity: 0, duration: 0.9, stagger: 0.08 })
          if (num) {
            const end = Number(num.dataset.count)
            const obj = { v: 0 }
            num.textContent = '00'
            tl.to(
              obj,
              {
                v: end,
                duration: 1.6,
                ease: 'power3.out',
                onUpdate: () => {
                  num.textContent = String(Math.round(obj.v)).padStart(2, '0')
                },
              },
              0,
            )
          }
        })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section id="achievements" className="section achievements" ref={ref} data-section>
      <div className="container">
        <SectionHeading number="05" label="At a glance" title="HIGHLIGHTS" spiral="spiral" side="left" />
        <ul className="stats">
          {achievements.map((a) => (
            <li className="stat" key={a.id}>
              <span className="stat-rule" aria-hidden="true" />
              <p className="stat-value stat-reveal">
                {a.value !== null ? (
                  <span data-count={a.value}>{String(a.value).padStart(2, '0')}</span>
                ) : (
                  <span className="stat-glyph">{a.glyph}</span>
                )}
              </p>
              <p className="stat-label stat-reveal">{a.label}</p>
              <p className="stat-note stat-reveal">{a.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
