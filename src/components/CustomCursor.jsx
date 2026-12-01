import { useEffect, useRef } from 'react'
import { gsap } from '../utils/gsap'
import { useMotion } from '../hooks/useMotion'

const TRAIL = 4


export default function CustomCursor() {
  const { reduced, isTouch } = useMotion()
  const enabled = !reduced && !isTouch
  const rootRef = useRef(null)

  useEffect(() => {
    if (!enabled) return undefined
    const root = rootRef.current
    const dot = root.querySelector('.cursor-dot')
    const ring = root.querySelector('.cursor-ring')
    const label = root.querySelector('.cursor-label')
    const trail = [...root.querySelectorAll('.cursor-trail')]
    document.documentElement.classList.add('has-cursor')

    const all = [dot, ring, ...trail]
    gsap.set(all, { xPercent: -50, yPercent: -50, x: window.innerWidth / 2, y: window.innerHeight / 2 })

    const to = (el, d) => ({
      x: gsap.quickTo(el, 'x', { duration: d, ease: 'power3' }),
      y: gsap.quickTo(el, 'y', { duration: d, ease: 'power3' }),
    })
    const dotTo = to(dot, 0.1)
    const ringTo = to(ring, 0.42)
    const trailTo = trail.map((t, i) => to(t, 0.22 + i * 0.1))

    let state = 'default'
    let visible = false

    const setState = (next, text = '') => {
      if (next === state && label.textContent === text) return
      state = next
      root.dataset.state = next
      label.textContent = text
    }

    const onMove = (e) => {
      if (!visible) {
        visible = true
        root.classList.add('is-visible')
      }
      dotTo.x(e.clientX)
      dotTo.y(e.clientY)
      ringTo.x(e.clientX)
      ringTo.y(e.clientY)
      trailTo.forEach((t) => {
        t.x(e.clientX)
        t.y(e.clientY)
      })
    }
    const onOver = (e) => {
      const t = e.target.closest?.('[data-cursor]')
      if (!t) return setState('default')
      const type = t.dataset.cursor
      const text = t.dataset.cursorLabel || (type === 'project' ? 'View project' : '')
      setState(type, text)
    }
    const onDown = () => root.classList.add('is-down')
    const onUp = () => root.classList.remove('is-down')
    const onLeave = () => {
      visible = false
      root.classList.remove('is-visible')
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.documentElement.addEventListener('pointerleave', onLeave)

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      document.documentElement.classList.remove('has-cursor')
      gsap.killTweensOf(all)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div className="cursor" ref={rootRef} data-state="default" aria-hidden="true">
      {Array.from({ length: TRAIL }, (_, i) => (
        <div className="cursor-trail" key={i} style={{ '--t': i }}>
          <span />
        </div>
      ))}
      <div className="cursor-ring">
        <span className="cursor-ring-inner" />
        <span className="cursor-label" />
      </div>
      <div className="cursor-dot">
        <span />
      </div>
    </div>
  )
}
