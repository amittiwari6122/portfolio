import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../utils/gsap'
import { useMotion } from '../hooks/useMotion'
import { navLinks, site } from '../data/site'
import MagneticButton from './MagneticButton'

export default function Navbar({ ready }) {
  const { scrollTo, lock, unlock, reduced } = useMotion()
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const navRef = useRef(null)
  const menuRef = useRef(null)
  const tlRef = useRef(null)
  const wasOpen = useRef(false)

  useGSAP(
    () => {
      ScrollTrigger.create({ start: 80, end: 'max', onToggle: (self) => setScrolled(self.isActive) })

      navLinks.forEach(({ id }) => {
        const el = document.getElementById(id)
        if (!el) return
        ScrollTrigger.create({
          trigger: el,
          start: 'top 50%',
          end: 'bottom 50%',
          refreshPriority: -1,
          onToggle: (self) => {
            if (self.isActive) setActive(id)
            else setActive((cur) => (cur === id ? '' : cur))
          },
        })
      })

      if (!reduced) gsap.set('.nav-bar', { yPercent: -120, opacity: 0 })

      const tl = gsap.timeline({ paused: true })
      tl.set(menuRef.current, { visibility: 'visible' })
        .fromTo(
          menuRef.current,
          { clipPath: 'circle(0% at 92% 4%)' },
          { clipPath: 'circle(150% at 92% 4%)', duration: reduced ? 0.01 : 0.9, ease: 'power4.inOut' },
        )
        .from('.mm-link-inner', { yPercent: 110, duration: 0.8, stagger: 0.06, ease: 'power4.out' }, reduced ? 0 : 0.35)
        .from('.mm-foot', { opacity: 0, y: 20, duration: 0.5 }, reduced ? 0 : 0.6)
      tlRef.current = tl
    },
    { scope: navRef },
  )

  useGSAP(
    () => {
      if (ready && !reduced) {
        gsap.to('.nav-bar', { yPercent: 0, opacity: 1, duration: 1.1, ease: 'expo.out', delay: 0.5 })
      }
    },
    { dependencies: [ready], scope: navRef },
  )

  useEffect(() => {
    const tl = tlRef.current
    if (!tl) return
    if (open) {
      wasOpen.current = true
      lock()
      tl.timeScale(1).play()
    } else if (wasOpen.current) {
      wasOpen.current = false
      tl.timeScale(1.7).reverse()
      unlock()
    }
  }, [open, lock, unlock])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (e, id) => {
    e.preventDefault()
    if (open) {
     
      const ripple = menuRef.current?.querySelector('.mm-ripple')
      if (ripple && !reduced) {
        const r = e.currentTarget.getBoundingClientRect()
        gsap.fromTo(
          ripple,
          { x: r.left + r.width / 2, y: r.top + r.height / 2, scale: 0, opacity: 0.6 },
          { scale: 1, opacity: 0, duration: 0.9, ease: 'power3.out' },
        )
      }
      setOpen(false)
      setTimeout(() => scrollTo(id === 'top' ? 0 : `#${id}`), reduced ? 0 : 450)
    } else {
      scrollTo(id === 'top' ? 0 : `#${id}`)
    }
  }

  return (
    <header ref={navRef} className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="nav-bar">
        <a href="#main" className="nav-logo" onClick={(e) => go(e, 'top')} aria-label={`${site.name} — back to top`} data-cursor="button">
          <span className="nav-logo-mark" aria-hidden="true">
            <span>A</span>
            <span>T</span>
          </span>
          <span className="nav-logo-full" aria-hidden="true">
            {site.name}
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          <ul>
            {navLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className={`nav-link ${active === l.id ? 'is-active' : ''}`}
                  aria-current={active === l.id ? 'true' : undefined}
                  onClick={(e) => go(e, l.id)}
                >
                  <span className="nav-link-text" data-text={l.label}>
                    {l.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <MagneticButton href={site.resume} variant="ghost" size="sm" arrow="up-right" external className="nav-resume">
            Resume
          </MagneticButton>
          <button
            type="button"
            className="nav-burger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="mobile-menu" ref={menuRef} aria-hidden={!open} inert={open ? undefined : ''}>
        <span className="mm-ripple" aria-hidden="true" />
        <nav aria-label="Mobile">
          <ul>
            {navLinks.map((l, i) => (
              <li key={l.id} className="mm-item">
                <a href={`#${l.id}`} className="mm-link" onClick={(e) => go(e, l.id)}>
                  <span className="mm-link-inner">
                    <span className="mm-num">0{i + 1}</span>
                    {l.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mm-foot">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.resume} target="_blank" rel="noopener noreferrer">
            Resume
          </a>
        </div>
      </div>
    </header>
  )
}
