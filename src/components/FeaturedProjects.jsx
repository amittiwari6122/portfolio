import { useRef } from 'react'
import { ArrowUpRight, ArrowDown } from 'lucide-react'
import { gsap, useGSAP, MQ } from '../utils/gsap'
import ProjectMedia from './ProjectMedia'
import { ProjectLinks, StatusBadge } from './ProjectCard'

function Panel({ project, onOpen }) {
  const mediaRef = useRef(null)
  const open = () => onOpen(project, mediaRef.current)
  return (
    <article className="fpanel">
      <div className="fpanel-media" ref={mediaRef} onClick={open} data-cursor="project" aria-hidden="true">
        <ProjectMedia project={project} />
        <span className="fpanel-shine" />
      </div>
      <div className="fpanel-info">
        <div className="fpanel-top">
          <span className="fpanel-num" aria-hidden="true">
            {project.number}
          </span>
          <StatusBadge status={project.status} />
        </div>
        <h3 className="fpanel-title">{project.title}</h3>
        <p className="fpanel-summary">{project.summary}</p>
        <ul className="chips" aria-label="Technologies">
          {project.tech.map((t) => (
            <li className="chip" key={t}>
              {t}
            </li>
          ))}
        </ul>
        <div className="fpanel-actions">
          <button type="button" className="pcard-open" onClick={open} data-cursor="button">
            <span>Case study</span>
            <ArrowUpRight size={18} aria-hidden="true" />
            <span className="sr-only">: {project.title}</span>
          </button>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  )
}

export default function FeaturedProjects({ projects, onOpen }) {
  const ref = useRef(null)
  const trackRef = useRef(null)
  const countRef = useRef(null)
  const barRef = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.desktop, () => {
        const track = trackRef.current
        const dist = () => track.scrollWidth - window.innerWidth
        const n = projects.length
        let lastIdx = -1

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ref.current,
            start: 'top top',
            end: () => `+=${dist() + window.innerHeight}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const hp = Math.min(1, self.progress / (1 / 1.4))
              barRef.current.style.transform = `scaleX(${hp})`
              const idx = Math.min(n - 1, Math.floor(hp * n))
              if (idx !== lastIdx) {
                lastIdx = idx
                countRef.current.textContent = String(idx + 1).padStart(2, '0')
              }
            },
          },
        })
        tl.to(track, { x: () => -dist(), ease: 'none', duration: 1 })
          .fromTo('.fpanel-media .pm-inner', { xPercent: -7 }, { xPercent: 7, ease: 'none', duration: 1 }, 0)
          .fromTo(
            '.fout-frame',
            { clipPath: 'inset(22% 26% 22% 26% round 32px)' },
            { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'power2.inOut', duration: 0.4 },
          )
          .fromTo('.fout-content', { scale: 0.85, opacity: 0.4 }, { scale: 1, opacity: 1, ease: 'power2.out', duration: 0.4 }, '<')
      })
      mm.add('(max-width: 1023px), (prefers-reduced-motion: reduce)', () => {
        const reduce = window.matchMedia(MQ.reduce).matches
        if (reduce) return
        gsap.utils.toArray('.fpanel').forEach((panel) => {
          gsap.fromTo(
            panel.querySelector('.fpanel-media'),
            { clipPath: 'inset(30% 10% 30% 10% round 24px)' },
            {
              clipPath: 'inset(0% 0% 0% 0% round 24px)',
              duration: 1.3,
              ease: 'expo.out',
              scrollTrigger: { trigger: panel, start: 'top 85%' },
            },
          )
          gsap.from(panel.querySelector('.pm-inner'), {
            scale: 1.3,
            duration: 1.6,
            ease: 'expo.out',
            scrollTrigger: { trigger: panel, start: 'top 85%' },
          })
        })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section className="featured" ref={ref} aria-label="Featured projects">
      <div className="featured-head container">
        <p className="featured-count" aria-hidden="true">
          <span ref={countRef}>01</span>
          <span className="featured-total"> / {String(projects.length).padStart(2, '0')}</span>
        </p>
        <span className="featured-bar" aria-hidden="true">
          <span ref={barRef} />
        </span>
        <p className="featured-hint" aria-hidden="true">
          Keep scrolling
        </p>
      </div>

      <div className="featured-track" ref={trackRef}>
        {projects.map((p) => (
          <Panel project={p} onOpen={onOpen} key={p.id} />
        ))}
        <div className="fout" aria-hidden="true">
          <div className="fout-frame">
            <div className="fout-content">
              <span>More projects</span>
              <ArrowDown size={42} strokeWidth={1.25} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
