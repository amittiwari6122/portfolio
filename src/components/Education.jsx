import { useRef } from 'react'
import { gsap, useGSAP, MQ } from '../utils/gsap'
import { education, certifications } from '../data/site'
import SectionHeading from './SectionHeading'

export default function Education() {
  const ref = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        gsap.utils.toArray('.edu-card').forEach((card) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 80%' } })
          tl.fromTo(
            card,
            { clipPath: 'inset(0% 100% 0% 0% round 28px)' },
            { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.4, ease: 'expo.inOut' },
          )
            .from(card.querySelector('.edu-mark'), { xPercent: -30, rotation: -12, opacity: 0, duration: 1.4, ease: 'expo.out' }, 0.5)
            .from(card.querySelectorAll('.edu-reveal'), { y: 24, opacity: 0, duration: 0.8, stagger: 0.08 }, 0.7)
        })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  const glow = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <section id="education" className="section education" ref={ref} data-section>
      <div className="container">
        <SectionHeading number="06" label="Where I studied" title="EDUCATION" spiral="loop" side="right" />
        {education.map((ed) => (
          <article className="edu-card" key={ed.id} onPointerMove={glow}>
            <span className="edu-mark" aria-hidden="true">
              {ed.mark}
            </span>
            <div className="edu-body">
              <p className="edu-years edu-reveal">{ed.years}</p>
              <h3 className="edu-degree edu-reveal">
                {ed.degree} <span>in {ed.field}</span>
              </h3>
              <p className="edu-school edu-reveal">{ed.institution}</p>
              {ed.grade && <p className="edu-grade edu-reveal">{ed.grade}</p>}
            </div>
          </article>
        ))}

        <h3 className="cert-heading">Certifications</h3>
        <ul className="cert-list">
          {certifications.map((c) => (
            <li className="cert-item" key={c.id}>
              <p className="cert-issuer">{c.issuer}</p>
              <p className="cert-title">{c.title}</p>
              {c.year && <p className="cert-year">{c.year}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
