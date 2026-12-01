import { useRef, useState } from 'react'
import { gsap, useGSAP, MQ } from '../utils/gsap'
import { skills, skillCategories, orbitRings, skillLevel, projectsUsing } from '../data/skills'
import { TechIcon } from '../utils/icons'
import SectionHeading from './SectionHeading'

function Orbit({ onPick }) {
  return (
    <div className="orbit" aria-hidden="true">
      <div className="orbit-system">
        <div className="orbit-core">
          <span className="orbit-core-pulse" />
          <span className="orbit-core-label">
            FULL
            <br />
            STACK
          </span>
        </div>
        {orbitRings.map((ring, ri) => (
          <div className="orbit-ring" key={ri} style={{ '--rr': ring.radius / 100, '--dur': `${ring.duration}s` }}>
            {ring.skills.map((key, i) => (
              <div className="orbit-item" key={key} style={{ '--a': `${(360 / ring.skills.length) * i + ri * 30}deg` }}>
                <div className="orbit-item-spin">
                  <span className="orbit-chip" onPointerEnter={() => onPick(key)}>
                    <span className="orbit-chip-body">
                      <TechIcon name={skills[key].icon} />
                      <span>{skills[key].name}</span>
                    </span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const [active, setActive] = useState('java')
  const current = skills[active]
  const used = [...new Map(projectsUsing(active).map((p) => [p.id, p])).values()]

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        // Section morph: a circular mask opens out of the About section
        gsap.fromTo(
          '.skills-panel',
          { clipPath: 'circle(9% at 50% 10%)' },
          {
            clipPath: 'circle(145% at 50% 10%)',
            ease: 'none',
            scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'top 5%', scrub: true },
          },
        )
        gsap.from('.skill-cat', {
          y: 40,
          opacity: 0,
          duration: 0.9,
          stagger: 0.08,
          scrollTrigger: { trigger: '.skills-board', start: 'top 82%' },
        })
      })
      mm.add(MQ.desktop, () => {
        gsap.fromTo(
          '.orbit-system',
          { '--sr': '-35deg' },
          {
            '--sr': '40deg',
            ease: 'none',
            scrollTrigger: { trigger: '.orbit', start: 'top bottom', end: 'bottom top', scrub: 1 },
          },
        )
        const tl = gsap.timeline({ scrollTrigger: { trigger: '.orbit', start: 'top 72%' } })
        tl.from('.orbit-core', { scale: 0.3, opacity: 0, duration: 1.4, ease: 'expo.out' })
          .from('.orbit-ring', { scale: 0.4, opacity: 0, duration: 1.4, ease: 'expo.out', stagger: 0.15 }, 0.1)
          .from('.orbit-chip-body', { scale: 0, opacity: 0, duration: 0.9, ease: 'back.out(1.7)', stagger: 0.06 }, 0.5)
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
    <section id="skills" className="section skills" ref={ref} data-section>
      <div className="skills-panel">
        <div className="container">
          <SectionHeading number="02" label="What I work with" title="SKILLS" spiral="via" side="right" />

          <div className="skills-layout">
            <Orbit onPick={setActive} />

            <div className="skills-side">
              <div className="skill-inspector" aria-live="polite">
                <div className="si-inner" key={active}>
                  <span className="si-icon">
                    <TechIcon name={current.icon} />
                  </span>
                  <div>
                    <p className="si-level">{skillLevel(active)}</p>
                    <h3 className="si-name">{current.name}</h3>
                  </div>
                  <p className="si-desc">{current.description}</p>
                  {used.length > 0 && (
                    <p className="si-used">
                      Used in: {used.map((p) => `${p.title} (${p.number})`).join(', ')}
                    </p>
                  )}
                </div>
              </div>

              <div className="skills-board">
                {skillCategories.map((cat) => (
                  <div className="skill-cat" key={cat.id}>
                    <h3 className="skill-cat-title">{cat.label}</h3>
                    <ul className="skill-list">
                      {cat.skills.map((key) => (
                        <li key={key}>
                          <button
                            type="button"
                            className={`skill-chip ${active === key ? 'is-active' : ''}`}
                            onPointerEnter={() => setActive(key)}
                            onPointerMove={glow}
                            onFocus={() => setActive(key)}
                            onClick={() => setActive(key)}
                            aria-pressed={active === key}
                            data-cursor="button"
                          >
                            <span className="skill-chip-icon">
                              <TechIcon name={skills[key].icon} />
                            </span>
                            <span>{skills[key].name}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
