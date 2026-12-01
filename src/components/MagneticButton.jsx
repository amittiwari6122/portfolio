import { useEffect, useRef } from 'react'
import { ArrowRight, ArrowUpRight, ArrowDown, ArrowUp } from 'lucide-react'
import { gsap } from '../utils/gsap'
import { useMotion } from '../hooks/useMotion'

const ARROWS = { right: ArrowRight, 'up-right': ArrowUpRight, down: ArrowDown, up: ArrowUp }


export default function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  arrow = 'right',
  strength = 0.32,
  className = '',
  external = false,
  download,
  ariaLabel,
}) {
  const ref = useRef(null)
  const innerRef = useRef(null)
  const fillRef = useRef(null)
  const { reduced, isTouch } = useMotion()
  const Arrow = ARROWS[arrow]

  useEffect(() => {
    if (reduced || isTouch) return undefined
    const el = ref.current
    const inner = innerRef.current
    const fill = fillRef.current
    const xTo = gsap.quickTo(el, 'x', { duration: 0.7, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.7, ease: 'power3.out' })
    const ixTo = gsap.quickTo(inner, 'x', { duration: 0.7, ease: 'power3.out' })
    const iyTo = gsap.quickTo(inner, 'y', { duration: 0.7, ease: 'power3.out' })

    const point = (e) => {
      const r = el.getBoundingClientRect()
      return {
        x: e.clientX - (r.left + r.width / 2),
        y: e.clientY - (r.top + r.height / 2),
        px: ((e.clientX - r.left) / r.width) * 100,
        py: ((e.clientY - r.top) / r.height) * 100,
      }
    }
    const onMove = (e) => {
      const p = point(e)
      xTo(p.x * strength)
      yTo(p.y * strength)
      ixTo(p.x * strength * 0.35)
      iyTo(p.y * strength * 0.35)
    }
    const onEnter = (e) => {
      const p = point(e)
      gsap.to(el, { scale: 1.04, duration: 0.6, ease: 'power3.out' })
      gsap.fromTo(
        fill,
        { clipPath: `circle(0% at ${p.px}% ${p.py}%)` },
        { clipPath: `circle(150% at ${p.px}% ${p.py}%)`, duration: 0.6, ease: 'power3.out', overwrite: true },
      )
    }
    const onLeave = (e) => {
      const p = point(e)
      xTo(0)
      yTo(0)
      ixTo(0)
      iyTo(0)
      gsap.to(el, { scale: 1, duration: 0.6, ease: 'power3.out' })
      gsap.to(fill, { clipPath: `circle(0% at ${p.px}% ${p.py}%)`, duration: 0.5, ease: 'power3.out', overwrite: true })
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointerleave', onLeave)
      gsap.killTweensOf([el, inner, fill])
    }
  }, [reduced, isTouch, strength])

  const handleClick = (e) => {
    const el = ref.current
    if (el && !reduced) {
      const r = el.getBoundingClientRect()
      const ripple = document.createElement('span')
      ripple.className = 'mbtn-ripple'
      ripple.style.left = `${e.clientX - r.left}px`
      ripple.style.top = `${e.clientY - r.top}px`
      el.appendChild(ripple)
      gsap.fromTo(
        ripple,
        { scale: 0, opacity: 0.5 },
        { scale: 1, opacity: 0, duration: 0.8, ease: 'power2.out', onComplete: () => ripple.remove() },
      )
    }
    onClick?.(e)
  }

  const content = (
    <>
      <span className="mbtn-fill" ref={fillRef} aria-hidden="true" />
      <span className="mbtn-inner" ref={innerRef}>
        <span className="mbtn-label">{children}</span>
        {Arrow && (
          <span className={`mbtn-arrow mbtn-arrow--${arrow}`} aria-hidden="true">
            <Arrow className="mbtn-arrow-a" size={size === 'xl' ? 30 : 18} strokeWidth={1.75} />
            <Arrow className="mbtn-arrow-b" size={size === 'xl' ? 30 : 18} strokeWidth={1.75} />
          </span>
        )}
      </span>
    </>
  )

  const classes = `mbtn mbtn--${variant} mbtn--${size} ${className}`.trim()

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        className={classes}
        onClick={handleClick}
        data-cursor="button"
        aria-label={ariaLabel}
        download={download}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    )
  }
  return (
    <button ref={ref} type="button" className={classes} onClick={handleClick} data-cursor="button" aria-label={ariaLabel}>
      {content}
    </button>
  )
}
