import { useEffect, useRef } from 'react'
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react'
import { gsap, useGSAP, MQ } from '../utils/gsap'
import { hasLink } from '../data/projects'
import { useMotion } from '../hooks/useMotion'
import ProjectMedia from './ProjectMedia'

export function ProjectLinks({ project, compact = false }) {
  return (
    <>
      {hasLink(project.github) && (
        <a className="plink" href={project.github} target="_blank" rel="noopener noreferrer" data-cursor="button">
          <Github size={16} aria-hidden="true" />
          {!compact && <span>GitHub</span>}
          {compact && <span className="sr-only">{project.title} on GitHub</span>}
        </a>
      )}
      {hasLink(project.live) && (
        <a className="plink" href={project.live} target="_blank" rel="noopener noreferrer" data-cursor="button">
          <ExternalLink size={16} aria-hidden="true" />
          {!compact && <span>Live demo</span>}
          {compact && <span className="sr-only">{project.title} live demo</span>}
        </a>
      )}
    </>
  )
}

export function StatusBadge({ status }) {
  if (status !== 'in-progress') return null
  return <span className="badge-progress">IN PROGRESS</span>
}

/**
 * Grid project card: clip-path reveal, 3D tilt (max 6°) with a light
 * reflection that follows the cursor, image zoom and a shifting number.
 */
export default function ProjectCard({ project, onOpen }) {
  const ref = useRef(null)
  const innerRef = useRef(null)
  const mediaRef = useRef(null)
  const { reduced, isTouch } = useMotion()

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 85%' } })
        tl.fromTo(
          ref.current,
          { clipPath: 'inset(35% 0% 0% 0% round 28px)', y: 70, opacity: 0 },
          { clipPath: 'inset(0% 0% 0% 0% round 28px)', y: 0, opacity: 1, duration: 1.3, ease: 'expo.out', clearProps: 'clipPath' },
        ).from(mediaRef.current.querySelector('.pm-inner'), { scale: 1.3, duration: 1.6, ease: 'expo.out' }, 0)
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  useEffect(() => {
    if (reduced || isTouch) return undefined
    const el = ref.current
    const inner = innerRef.current
    const rx = gsap.quickTo(inner, 'rotationX', { duration: 0.6, ease: 'power3.out' })
    const ry = gsap.quickTo(inner, 'rotationY', { duration: 0.6, ease: 'power3.out' })
    const MAX = 6
    const move = (e) => {
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      rx((0.5 - py) * 2 * MAX)
      ry((px - 0.5) * 2 * MAX)
      el.style.setProperty('--mx', `${px * 100}%`)
      el.style.setProperty('--my', `${py * 100}%`)
    }
    const leave = () => {
      rx(0)
      ry(0)
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [reduced, isTouch])

  const open = () => onOpen(project, mediaRef.current)

  return (
    <article className="pcard" ref={ref} data-cursor="project">
      <div className="pcard-inner" ref={innerRef}>
        <div className="pcard-media" ref={mediaRef} onClick={open} aria-hidden="true">
          <ProjectMedia project={project} />
        </div>
        <span className="pcard-light" aria-hidden="true" />
        <div className="pcard-body">
          <div className="pcard-top">
            <span className="pcard-num">{project.number}</span>
            <StatusBadge status={project.status} />
          </div>
          <h3 className="pcard-title">{project.title}</h3>
          <p className="pcard-summary">{project.summary}</p>
          <ul className="chips" aria-label="Technologies">
            {project.tech.map((t) => (
              <li className="chip" key={t}>
                {t}
              </li>
            ))}
          </ul>
          <div className="pcard-actions">
            <button type="button" className="pcard-open" onClick={open} data-cursor="button">
              <span>Case study</span>
              <ArrowUpRight size={18} aria-hidden="true" />
              <span className="sr-only">: {project.title}</span>
            </button>
            <ProjectLinks project={project} compact />
          </div>
        </div>
      </div>
    </article>
  )
}
