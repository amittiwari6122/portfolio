import { useRef } from 'react'
import { gsap, useGSAP, MQ } from '../utils/gsap'
import { subscribeVelocity } from '../utils/motionState'
import { useMotion } from '../hooks/useMotion'
import { site } from '../data/site'
import SplitText from './SplitText'
import MagneticButton from './MagneticButton'

export default function Hero({ ready }) {
  const ref = useRef(null)
  const introRef = useRef(null)
  const { scrollTo, reduced } = useMotion()

  // Build the intro (paused) while the preloader still covers the page
  useGSAP(
    () => {
      if (reduced) return
      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power4.out' } })
      tl.from('.hero-hello .char', { yPercent: 110, opacity: 0, duration: 0.8, stagger: 0.03 })
        .from(
          '.hero-name .char',
          { yPercent: 120, rotationX: -80, opacity: 0, transformOrigin: '50% 100%', duration: 1.3, stagger: 0.05 },
          '-=0.45',
        )
        .from('.hero-role', { clipPath: 'inset(0% 100% 0% 0%)', duration: 1.1, ease: 'expo.out', stagger: 0.18 }, '-=0.8')
        .from('.hero-role-idx', { opacity: 0, x: -10, duration: 0.6, stagger: 0.18 }, '<')
        .from('.hero-intro', { y: 24, opacity: 0, duration: 0.9 }, '-=0.7')
        .from('.hero-ctas > *', { y: 30, opacity: 0, duration: 0.9, stagger: 0.1 }, '-=0.7')
        .from('.hero-foot > *', { opacity: 0, y: 14, duration: 0.7, stagger: 0.08 }, '-=0.6')
      introRef.current = tl
    },
    { scope: ref },
  )

  useGSAP(
    () => {
      if (ready) introRef.current?.play()
    },
    { dependencies: [ready] },
  )

  // Scroll-out, mouse parallax, velocity skew
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        const st = { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true }
        gsap.to('.hero-name-line--a', { xPercent: -10, opacity: 0.15, ease: 'none', scrollTrigger: st })
        gsap.to('.hero-name-line--b', { xPercent: 10, opacity: 0.15, ease: 'none', scrollTrigger: st })
        gsap.to('.hero-sub', { yPercent: -40, opacity: 0, ease: 'none', scrollTrigger: { ...st, end: '60% top' } })

        const name = ref.current.querySelector('.hero-name')
        const skew = gsap.quickSetter(name, 'skewX', 'deg')
        const unsub = subscribeVelocity((v) => skew(gsap.utils.clamp(-8, 8, -v * 0.18)))
        return () => unsub()
      })
      mm.add(MQ.fine, () => {
        const name = ref.current.querySelector('.hero-name')
        const xTo = gsap.quickTo(name, 'x', { duration: 1.4, ease: 'power3.out' })
        const yTo = gsap.quickTo(name, 'y', { duration: 1.4, ease: 'power3.out' })
        const onMove = (e) => {
          xTo((e.clientX / window.innerWidth - 0.5) * -22)
          yTo((e.clientY / window.innerHeight - 0.5) * -14)
        }
        window.addEventListener('pointermove', onMove, { passive: true })
        return () => window.removeEventListener('pointermove', onMove)
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  const go = (e, target) => {
    e.preventDefault()
    scrollTo(target)
  }

  return (
    <section id="home" className="hero" ref={ref} data-section aria-label="Introduction">
      <div className="hero-inner container">
        <SplitText as="p" className="hero-hello" text="HELLO, I'M" />

        <h1 className="hero-name">
          <span className="sr-only">{site.name}</span>
          <span className="hero-name-line hero-name-line--a">
            <SplitText text={site.firstName.toUpperCase()} srText={false} />
          </span>
          <span className="hero-name-line hero-name-line--b">
            <SplitText text={site.lastName.toUpperCase()} srText={false} />
          </span>
        </h1>

        <div className="hero-sub">
        <div className="hero-roles">
          {site.roles.map((role, i) => (
            <p className="hero-role" key={role}>
              <span className="hero-role-idx">0{i + 1}</span>
              <span className="hero-role-text">{role}</span>
            </p>
          ))}
        </div>

        <p className="hero-intro">
        Final-year B.Tech IT student building full-stack web and Android applications with Java, JavaScript, React and Node.js.
        </p>

        <div className="hero-ctas">
          <MagneticButton href="#projects" onClick={(e) => go(e, '#projects')} variant="primary">
            View my work
          </MagneticButton>
          <MagneticButton href="#contact" onClick={(e) => go(e, '#contact')} variant="ghost">
            Contact me
          </MagneticButton>
        </div>
        </div>
      </div>

      <div className="hero-foot container">
        <span>B.Tech in Information Technology</span>
        <a href="#about" className="scroll-cue" onClick={(e) => go(e, '#about')} aria-label="Scroll to About">
          <span>Scroll</span>
          <span className="scroll-cue-line" aria-hidden="true" />
        </a>
        <span>Java, React, Node.js and SQL</span>
      </div>
    </section>
  )
}
