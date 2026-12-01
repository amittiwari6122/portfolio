import { useRef } from 'react'
import { gsap, useGSAP, MQ } from '../utils/gsap'
import { experience } from '../data/experience'
import SectionHeading from './SectionHeading'

const LINES = 14

export default function Experience() {
  const ref = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        // Transition: the Skills grid stretches into vertical lines that part to reveal the timeline
        const lines = gsap.utils.toArray('.gt-line')
        const center = (lines.length - 1) / 2
        const tl = gsap.timeline({
          scrollTrigger: { trigger: '.grid-transition', start: 'top 90%', end: 'bottom 20%', scrub: 0.8 },
        })
        tl.fromTo(lines, { scaleY: 0 }, { scaleY: 1, ease: 'power2.out', stagger: { each: 0.04, from: 'center' } })
          .to(lines, { x: (i) => (i - center) * 26, opacity: 0, ease: 'power2.in' })

        // Timeline line draws with scroll
        gsap.fromTo(
          '.tl-fill',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: '.timeline', start: 'top 65%', end: 'bottom 55%', scrub: true },
          },
        )

        gsap.utils.toArray('.tl-item').forEach((item, i) => {
          const card = item.querySelector('.tl-card')
          const fromLeft = i % 2 === 0
          gsap.fromTo(
            card,
            { x: fromLeft ? -80 : 80, opacity: 0, clipPath: fromLeft ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)' },
            {
              x: 0,
              opacity: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.3,
              ease: 'expo.out',
              scrollTrigger: { trigger: item, start: 'top 72%' },
            },
          )
          gsap.from(item.querySelectorAll('.tl-reveal'), {
            y: 20,
            opacity: 0,
            duration: 0.8,
            stagger: 0.07,
            delay: 0.3,
            scrollTrigger: { trigger: item, start: 'top 72%' },
          })
        })
      })
      // Node lights up when the drawn line reaches it (also in reduced motion)
      gsap.utils.toArray('.tl-item').forEach((item) => {
        gsap.timeline({
          scrollTrigger: { trigger: item, start: 'top 60%', toggleClass: { targets: item, className: 'is-lit' } },
        })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section id="experience" className="section experience" ref={ref} data-section>
      <div className="grid-transition" aria-hidden="true">
        {Array.from({ length: LINES }, (_, i) => (
          <span className="gt-line" key={i} />
        ))}
      </div>

      <div className="container">
        <SectionHeading number="03" label="Where I've worked" title="EXPERIENCE" spiral="loop" side="left" />

        <div className="timeline">
          <span className="tl-track" aria-hidden="true">
            <span className="tl-fill" />
          </span>
          <ol className="tl-list">
          {experience.map((job, i) => (
            <li className={`tl-item ${i % 2 ? 'tl-item--right' : 'tl-item--left'}`} key={job.id}>
              <span className="tl-node" aria-hidden="true" />
              <article className="tl-card">
                <span className="tl-ghost" aria-hidden="true">
                  {job.company}
                </span>
                <p className="tl-meta tl-reveal">
                  <span className="tl-type">{job.type}</span>
                  {job.duration && <span className="tl-duration">{job.duration}</span>}
                </p>
                <h3 className="tl-role tl-reveal">{job.role}</h3>
                <p className="tl-company tl-reveal">{job.company}</p>
                {job.tech.length > 0 && (
                  <ul className="chips tl-reveal" aria-label="Technologies">
                    {job.tech.map((t) => (
                      <li className="chip" key={t}>
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
                {job.highlights.length > 0 && (
                  <ul className="tl-highlights tl-reveal">
                    {job.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
              </article>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
