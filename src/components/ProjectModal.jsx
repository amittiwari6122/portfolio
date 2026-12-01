import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { gsap } from '../utils/gsap'
import { useMotion } from '../hooks/useMotion'
import ProjectMedia from './ProjectMedia'
import { ProjectLinks, StatusBadge } from './ProjectCard'

const SECTIONS = [
  ['problem', 'Problem'],
  ['solution', 'Solution'],
  ['role', 'My role'],
  ['challenges', 'Challenges'],
]


export default function ProjectModal({ state, onClose }) {
  const project = state?.project
  const source = state?.source
  const rootRef = useRef(null)
  const scrollRef = useRef(null)
  const mediaRef = useRef(null)
  const closeRef = useRef(null)
  const closing = useRef(false)
  const opener = useRef(null)
  const { lock, unlock, reduced } = useMotion()

  const flipFrom = useCallback(() => {
    if (!source || !document.body.contains(source)) return null
    const from = source.getBoundingClientRect()
    const to = mediaRef.current.getBoundingClientRect()
    if (!to.width || !to.height) return null
    return {
      x: from.left - to.left,
      y: from.top - to.top,
      scaleX: from.width / to.width,
      scaleY: from.height / to.height,
    }
  }, [source])

  useLayoutEffect(() => {
    if (!project) return undefined
    closing.current = false
    opener.current = document.activeElement
    lock()
    const q = gsap.utils.selector(rootRef)
    const ctx = gsap.context(() => {
      const tl = gsap.timeline()
      tl.fromTo(q('.pmod-backdrop'), { opacity: 0 }, { opacity: 1, duration: reduced ? 0.2 : 0.6, ease: 'power2.out' }, 0)
      const flip = !reduced && flipFrom()
      if (flip) {
        gsap.set(source, { opacity: 0 })
        tl.fromTo(
          mediaRef.current,
          { ...flip, transformOrigin: '0 0' },
          { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 1.05, ease: 'expo.inOut' },
          0,
        )
      } else {
        tl.fromTo(
          mediaRef.current,
          { clipPath: 'inset(40% 40% 40% 40%)', opacity: 0 },
          { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: reduced ? 0.2 : 0.8, ease: 'expo.out' },
          0,
        )
      }
      if (!reduced) {
        tl.from(q('.pmod-reveal'), { y: 40, opacity: 0, duration: 0.8, stagger: 0.06, ease: 'power3.out' }, 0.6).from(
          q('.pmod-close'),
          { scale: 0, rotation: -90, duration: 0.7, ease: 'back.out(2)' },
          0.7,
        )
      }
    }, rootRef)
    closeRef.current?.focus({ preventScroll: true })
    return () => ctx.revert()
  }, [project, source, reduced, lock, flipFrom])

  const close = useCallback(() => {
    if (closing.current || !project) return
    closing.current = true
    const q = gsap.utils.selector(rootRef)
    const done = () => {
      if (source) gsap.set(source, { opacity: 1 })
      unlock()
      onClose()
      opener.current?.focus?.({ preventScroll: true })
    }
    if (reduced) {
      gsap.to(rootRef.current, { opacity: 0, duration: 0.2, onComplete: done })
      return
    }
    const tl = gsap.timeline({ onComplete: done })
    tl.to(q('.pmod-reveal, .pmod-close'), { opacity: 0, y: 16, duration: 0.3, stagger: 0.015, ease: 'power2.in' })
    const atTop = (scrollRef.current?.scrollTop || 0) < 40
    const flip = atTop && flipFrom()
    if (flip) {
      tl.to(mediaRef.current, { ...flip, transformOrigin: '0 0', duration: 0.85, ease: 'expo.inOut' }, 0.1)
    } else {
      tl.to(mediaRef.current, { opacity: 0, scale: 0.92, duration: 0.5, ease: 'power3.in' }, 0.1)
    }
    tl.to(q('.pmod-backdrop'), { opacity: 0, duration: 0.45, ease: 'power2.in' }, '-=0.35')
  }, [project, source, reduced, unlock, onClose, flipFrom])

  // Keyboard: ESC + focus trap
  useEffect(() => {
    if (!project) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        close()
      }
      if (e.key === 'Tab') {
        const focusables = rootRef.current.querySelectorAll('a[href], button:not([disabled])')
        if (!focusables.length) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [project, close])

  if (!project) return null
  const cs = project.caseStudy || {}
  const overview = cs.overview || project.summary

  return (
    <div className="pmod" ref={rootRef} role="dialog" aria-modal="true" aria-labelledby="pmod-title">
      <div className="pmod-backdrop" onClick={close} />
      <button type="button" className="pmod-close" ref={closeRef} onClick={close} aria-label="Close case study" data-cursor="button">
        <X size={22} strokeWidth={1.5} aria-hidden="true" />
      </button>

      <div className="pmod-scroll" ref={scrollRef} data-lenis-prevent onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="pmod-panel">
          <div className="pmod-media" ref={mediaRef}>
            <ProjectMedia project={project} eager />
          </div>

          <div className="pmod-body">
            <header className="pmod-head">
              <p className="pmod-num pmod-reveal">
                Project {project.number} <StatusBadge status={project.status} />
              </p>
              <h2 id="pmod-title" className="pmod-title pmod-reveal">
                {project.title}
              </h2>
              <p className="pmod-overview pmod-reveal">{overview}</p>
            </header>

            <div className="pmod-grid">
              <aside className="pmod-aside">
                <div className="pmod-block pmod-reveal">
                  <h3>Technology</h3>
                  <ul className="chips">
                    {project.tech.map((t) => (
                      <li className="chip" key={t}>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pmod-links pmod-reveal">
                  <ProjectLinks project={project} />
                </div>
              </aside>

              <div className="pmod-main">
                {cs.features?.length > 0 && (
                  <div className="pmod-block pmod-reveal">
                    <h3>Features</h3>
                    <ul className="pmod-features">
                      {cs.features.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {SECTIONS.filter(([k]) => cs[k]).map(([k, label]) => (
                  <div className="pmod-block pmod-reveal" key={k}>
                    <h3>{label}</h3>
                    <p>{cs[k]}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
