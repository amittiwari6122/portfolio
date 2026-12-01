import { useRef } from 'react'
import { gsap, useGSAP, MQ } from '../utils/gsap'
import { MORPH } from '../utils/shapes'
import SplitText from './SplitText'

const STAGES = ['Idea', 'Structure', 'Iteration', 'Execution', 'Product']
const ORDER = ['circle', 'square', 'blob', 'line', 'frame']


export default function ProjectsIntro() {
  const ref = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      const q = gsap.utils.selector(ref)
      const shape = q('.morph-shape')[0]
      const labels = q('.morph-stage')

      mm.add(MQ.motion, () => {
        gsap.set(shape, { attr: { d: MORPH.circle } })
        gsap.set(labels, { opacity: 0, yPercent: 60 })
        gsap.set(labels[0], { opacity: 1, yPercent: 0 })

        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
          scrollTrigger: {
            trigger: ref.current,
            start: 'top top',
            end: () => `+=${window.innerHeight * (window.innerWidth < 768 ? 1.6 : 2.2)}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })
        tl.from('.morph-svg', { scale: 0.6, opacity: 0, duration: 0.6 })
        ORDER.slice(1).forEach((key, i) => {
          tl.to(shape, { attr: { d: MORPH[key] }, duration: 1 })
            .to('.morph-svg', { rotation: key === 'blob' ? 12 : 0, duration: 1 }, '<')
            .to(labels[i], { opacity: 0, yPercent: -60, duration: 0.5 }, '<')
            .to(labels[i + 1], { opacity: 1, yPercent: 0, duration: 0.5 }, '<0.4')
        })
        tl.to('.morph-fill', { opacity: 1, duration: 0.6 }, '-=0.6')
          .to('.morph-stages', { opacity: 0, duration: 0.4 })
          .from('.morph-title .char', { yPercent: 110, opacity: 0, stagger: 0.04, duration: 0.8, ease: 'power4.out' }, '<')
          .from('.morph-sub', { opacity: 0, y: 20, duration: 0.6 }, '-=0.3')
          .to({}, { duration: 0.4 })
      })
      mm.add(MQ.reduce, () => {
        gsap.set(shape, { attr: { d: MORPH.frame } })
        gsap.set('.morph-fill', { opacity: 1 })
        gsap.set('.morph-stages', { opacity: 0 })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section className="pintro" ref={ref} aria-labelledby="projects-title" data-spiral="line" data-spiral-side="left">
      <div className="pintro-stage">
        <p className="pintro-label">
          <span className="sh-index">04</span>
          <span className="sh-rule" aria-hidden="true" />
          <span>Projects</span>
        </p>

        <div className="morph">
          <svg className="morph-svg" viewBox="0 0 800 500" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id="morph-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" className="morph-stop-a" />
                <stop offset="1" className="morph-stop-b" />
              </linearGradient>
            </defs>
            <path className="morph-shape" d={MORPH.frame} />
          </svg>
          <span className="morph-fill" aria-hidden="true" />

          <div className="morph-stages" aria-hidden="true">
            {STAGES.map((s, i) => (
              <span className="morph-stage" key={s}>
                <em>{String(i + 1).padStart(2, '0')}</em>
                {s}
              </span>
            ))}
          </div>

          <div className="morph-content">
            <SplitText as="h2" className="morph-title" text="SELECTED WORK" />
            <p className="morph-sub" id="projects-title">
              Projects across web, Android, Java and computer vision.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
