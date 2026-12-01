import { useRef } from 'react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { Mail } from 'lucide-react'
import { gsap, useGSAP, MQ } from '../utils/gsap'
import { useMotion } from '../hooks/useMotion'
import { site } from '../data/site'
import SplitText from './SplitText'
import MagneticButton from './MagneticButton'

export default function Footer() {
  const ref = useRef(null)
  const { scrollTo } = useMotion()
  const year = new Date().getFullYear()

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        gsap.from('.footer-giant .char', {
          yPercent: 100,
          duration: 1.2,
          ease: 'power4.out',
          stagger: 0.04,
          scrollTrigger: { trigger: '.footer-giant', start: 'top 95%' },
        })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <footer className="footer" ref={ref}>
      <div className="container">
        <div className="footer-top">
          <div>
            <p className="footer-name">{site.name.toUpperCase()}</p>
            <p className="footer-roles">
              {site.roles.map((r) => (
                <span key={r}>{r.toUpperCase()}</span>
              ))}
            </p>
          </div>
          <ul className="footer-social">
            <li>
              <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" data-cursor="button">
                <FaGithub size={18} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" data-cursor="button">
                <FaLinkedinIn size={18} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} aria-label="Email" data-cursor="button">
                <Mail size={18} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-giant" aria-hidden="true">
          <SplitText text={site.name.toUpperCase()} srText={false} />
        </div>

        <div className="footer-bottom">
          <span>&copy; {year} {site.name}</span>
          <span>Built with React, GSAP and Three.js</span>
          <MagneticButton onClick={() => scrollTo(0, { duration: 2.2 })} variant="ghost" size="sm" arrow="up">
            Back to top
          </MagneticButton>
        </div>
      </div>
    </footer>
  )
}
