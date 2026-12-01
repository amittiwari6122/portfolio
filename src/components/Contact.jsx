import { useRef, useState } from 'react'
import { Mail, Phone, Check, Copy } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { gsap, useGSAP, MQ } from '../utils/gsap'
import { site } from '../data/site'
import SplitText from './SplitText'
import MagneticButton from './MagneticButton'

export default function Contact() {
  const ref = useRef(null)
  const toastRef = useRef(null)
  const [copied, setCopied] = useState(false)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'top 10%', scrub: 1 },
        })
        tl.from('.contact-kicker', { opacity: 0, y: 30, duration: 0.4 })
          .from('.contact-title', { scale: 0.55, duration: 1.2, ease: 'power2.out' }, 0)
          .from('.contact-title .char', { yPercent: 110, opacity: 0, stagger: 0.025, duration: 0.6, ease: 'power3.out' }, 0.1)
          .fromTo('.contact-circle', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.2, ease: 'power2.out' }, 0.3)
          .from('.contact-cta', { scale: 0, opacity: 0, duration: 0.6, ease: 'back.out(1.6)' }, 0.9)
          .fromTo('.contact-glow', { opacity: 0 }, { opacity: 1, duration: 0.6 }, 1)
          .from('.contact-sub, .contact-link', { y: 24, opacity: 0, stagger: 0.06, duration: 0.5 }, 1)
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      if (toastRef.current) {
        gsap.fromTo(
          toastRef.current,
          { y: 10, opacity: 0, scale: 0.9 },
          { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2)' },
        )
        gsap.to(toastRef.current, { opacity: 0, y: -8, delay: 1.8, duration: 0.4, onComplete: () => setCopied(false) })
      }
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  return (
    <section id="contact" className="section contact" ref={ref} data-section>
      <div className="contact-bg" aria-hidden="true">
        <span className="contact-circle" />
        <span className="contact-glow" />
      </div>

      <div className="container contact-inner" data-spiral="dot" data-spiral-side="center">
        <p className="contact-kicker">
          <span className="sh-index">07</span>
          <span className="sh-rule" aria-hidden="true" />
          <span>Contact</span>
        </p>

        <h2 className="contact-title">
          <span className="sr-only">Let&rsquo;s build something great.</span>
          <span className="ct-line" aria-hidden="true">
            <SplitText text="LET'S BUILD" srText={false} />
          </span>
          <span className="ct-line ct-line--outline" aria-hidden="true">
            <SplitText text="SOMETHING GREAT." srText={false} />
          </span>
        </h2>

        <p className="contact-sub">Have a role, a project or an idea in mind? Send me a message.</p>

        <div className="contact-cta">
          <MagneticButton href={`mailto:${site.email}`} size="xl" variant="primary" strength={0.4}>
            Let&rsquo;s talk
          </MagneticButton>
        </div>

        <ul className="contact-links">
          <li className="contact-link">
            <button type="button" className="clink" onClick={copyEmail} data-cursor="button">
              <Mail size={18} aria-hidden="true" />
              <span>{site.email}</span>
              {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" className="clink-copy" />}
              <span className="sr-only">Copy email address</span>
            </button>
            <span className="clink-toast" ref={toastRef} role="status">
              {copied ? 'Email copied' : ''}
            </span>
          </li>
          <li className="contact-link">
            <a className="clink" href={site.github} target="_blank" rel="noopener noreferrer" data-cursor="button">
              <FaGithub size={18} aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </li>
          <li className="contact-link">
            <a className="clink" href={site.linkedin} target="_blank" rel="noopener noreferrer" data-cursor="button">
              <FaLinkedinIn size={18} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </li>
          {site.phone && (
            <li className="contact-link">
              <a className="clink" href={`tel:${site.phone.replace(/\s+/g, '')}`} data-cursor="button">
                <Phone size={18} aria-hidden="true" />
                <span>{site.phone}</span>
              </a>
            </li>
          )}
        </ul>
      </div>
    </section>
  )
}
