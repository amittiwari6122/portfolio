import { useRef } from 'react'
import { gsap, useGSAP, MQ } from '../utils/gsap'
import { site, education } from '../data/site'
import SectionHeading from './SectionHeading'
import LiquidImage from './LiquidImage'

const STATEMENT = 'I build modern web experiences with Java, JavaScript and full-stack technologies.'

const FACTS = [
  { k: 'Background', v: `${education[0].degree}, ${education[0].field} (CGPA 9.27)` },
  { k: 'Core language', v: 'Java' },
  { k: 'Web stack', v: 'React, Node.js, Express.js, Flask' },
  { k: 'Databases', v: 'MySQL, PostgreSQL, MongoDB' },
]

function ProfilePlaceholder() {
  return (
    <div className="profile-ph" role="img" aria-label={`${site.name} — photo placeholder`}>
      <span className="profile-ph-initials">{site.initials}</span>
      <span className="profile-ph-hint">Add /assets/profile.jpg</span>
    </div>
  )
}

export default function About() {
  const ref = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        // Statement "reads itself" as you scroll
        gsap.fromTo(
          '.about-statement .word',
          { opacity: 0.12 },
          {
            opacity: 1,
            ease: 'none',
            stagger: 0.1,
            scrollTrigger: { trigger: '.about-statement', start: 'top 82%', end: 'bottom 40%', scrub: true },
          },
        )
        gsap.from('.about-copy > *', {
          y: 40,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
          scrollTrigger: { trigger: '.about-copy', start: 'top 80%' },
        })
        gsap.from('.about-fact', {
          y: 24,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          scrollTrigger: { trigger: '.about-facts', start: 'top 85%' },
        })
        gsap.from('.about-fact-line', {
          scaleX: 0,
          duration: 1.2,
          ease: 'expo.out',
          stagger: 0.08,
          scrollTrigger: { trigger: '.about-facts', start: 'top 85%' },
        })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section id="about" className="section about" ref={ref} data-section>
      <div className="container">
        <SectionHeading number="01" label="Who I am" title="ABOUT ME" spiral="loop" side="left" />

        <p className="about-statement">
          {STATEMENT.split(' ').map((w, i) => (
            <span className="word" key={i}>
              {w}{' '}
            </span>
          ))}
        </p>

        <div className="about-grid">
          <div className="about-visual">
            <LiquidImage src={site.profileImage} alt={`Portrait of ${site.name}`} fallback={<ProfilePlaceholder />} />
          </div>

          <div className="about-copy">
            <p>
              Final-year B.Tech (Information Technology) student with a strong foundation in Java programming, web technologies and database management. Hands-on experience in developing full-stack web applications along with Java-based and Android applications.
            </p>
            <p>
              Skilled in using AI tools and writing effective prompts to speed up development and problem solving. Quick to adapt, manage time well and learn new technologies, with a commitment to building efficient, reliable and user-focused software.
            </p>
            <p>
              I use AI tools and well-written prompts to speed up development and problem solving. I adapt
              quickly, manage my time well and like learning new technologies, with a commitment to building
              efficient, reliable and user-focused software.
            </p>

            <dl className="about-facts">
              {FACTS.map((f) => (
                <div className="about-fact" key={f.k}>
                  <span className="about-fact-line" aria-hidden="true" />
                  <dt>{f.k}</dt>
                  <dd>{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
