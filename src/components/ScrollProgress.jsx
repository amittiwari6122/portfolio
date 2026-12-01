import { useRef } from 'react'
import { gsap, useGSAP } from '../utils/gsap'

export default function ScrollProgress() {
  const ref = useRef(null)
  useGSAP(() => {
    gsap.to(ref.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
    })
  })
  return (
    <div className="scroll-progress" aria-hidden="true">
      <div className="scroll-progress-bar" ref={ref} />
    </div>
  )
}
