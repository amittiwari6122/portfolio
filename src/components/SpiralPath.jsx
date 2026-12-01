import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../utils/gsap'
import { useMotion } from '../hooks/useMotion'


const SAMPLES = 900

function rectWithin(el, mainTop) {
  const box = el.parentElement?.classList.contains('pin-spacer') ? el.parentElement : el
  const r = box.getBoundingClientRect()
  return { top: r.top - mainTop, bottom: r.bottom - mainTop }
}

function buildPath(main, mobile) {
  const W = main.clientWidth
  const mainTop = main.getBoundingClientRect().top
  const hero = main.querySelector('.hero')
  const startY = hero ? rectWithin(hero, mainTop).bottom - 30 : 0
  const pts = [{ x: W / 2, y: startY, type: 'start' }]

  main.querySelectorAll('[data-spiral]').forEach((el, i) => {
    const type = el.dataset.spiral
    const side = el.dataset.spiralSide
    const section = el.closest('section') || el
    const head = rectWithin(el, mainTop)
    const sec = rectWithin(section, mainTop)
    let x
    if (mobile) x = W * (i % 2 ? 0.055 : 0.03)
    else x = side === 'right' ? W * 0.955 : side === 'center' ? W / 2 : W * 0.045
    const y = Math.max(head.top - 40, pts[pts.length - 1].y + 80)
    pts.push({ x, y, type: mobile ? 'via' : type, side })
    if (type !== 'dot') {
      const yb = Math.max(sec.bottom - 70, y + 160)
      pts.push({ x: type === 'line' && !mobile ? W - x : x, y: yb, type: 'via' })
    }
  })

  let cx = pts[0].x
  let cy = pts[0].y
  let d = `M ${cx.toFixed(1)} ${cy.toFixed(1)}`
  for (let i = 1; i < pts.length; i++) {
    const p = pts[i]
    const dy = p.y - cy
    d += ` C ${cx.toFixed(1)} ${(cy + dy * 0.55).toFixed(1)} ${p.x.toFixed(1)} ${(p.y - dy * 0.55).toFixed(1)} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`
    cx = p.x
    cy = p.y
    const dir = p.side === 'right' ? -1 : 1
    if (p.type === 'loop') {
      const r = 34
      d += ` a ${r} ${r} 0 1 ${dir > 0 ? 0 : 1} ${2 * r * dir} 0 a ${r} ${r} 0 1 ${dir > 0 ? 0 : 1} ${-2 * r * dir} 0`
    } else if (p.type === 'spiral') {
      let r = 30
      let x = cx
      for (let k = 0; k < 4; k++) {
        const s = k % 2 === 0 ? dir : -dir
        d += ` a ${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${(2 * r * s).toFixed(1)} 0`
        x += 2 * r * s
        r *= 0.72
      }
      cx = x
    } else if (p.type === 'line') {
      d += ` C ${(cx + W * 0.1).toFixed(1)} ${(cy + 60).toFixed(1)} ${(W - cx - W * 0.1).toFixed(1)} ${(cy + 60).toFixed(1)} ${(W - cx).toFixed(1)} ${cy.toFixed(1)}`
      cx = W - cx
    }
  }
  return { d, end: pts[pts.length - 1] }
}

export default function SpiralPath() {
  const svgRef = useRef(null)
  const { isMobile, reduced } = useMotion()

  useGSAP(
    () => {
      const svg = svgRef.current
      const main = svg.parentElement
      const path = svg.querySelector('.spiral-line')
      const glow = svg.querySelector('.spiral-glow')
      const head = svg.querySelector('.spiral-head')
      const end = svg.querySelector('.spiral-end')
      let table = []
      let total = 1
      let current = 0

      const build = () => {
        const H = main.offsetHeight
        const W = main.clientWidth
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`)
        svg.style.height = `${H}px`
        const { d, end: last } = buildPath(main, isMobile)
        path.setAttribute('d', d)
        glow.setAttribute('d', d)
        end.setAttribute('cx', last.x)
        end.setAttribute('cy', last.y)
        total = path.getTotalLength() || 1
        // lookup: length → running max y, for "tip follows viewport"
        table = []
        let maxY = -Infinity
        for (let i = 0; i <= SAMPLES; i++) {
          const len = (i / SAMPLES) * total
          const pt = path.getPointAtLength(len)
          maxY = Math.max(maxY, pt.y)
          table.push({ len, y: maxY })
        }
      }

      const lengthAt = (y) => {
        let lo = 0
        let hi = table.length - 1
        while (lo < hi) {
          const mid = (lo + hi) >> 1
          if (table[mid].y < y) lo = mid + 1
          else hi = mid
        }
        return table[lo]?.len ?? 0
      }

      const draw = (len) => {
        const p = Math.min(1, Math.max(0, len / total))
        path.style.strokeDashoffset = 1 - p
        glow.style.strokeDashoffset = 1 - p
        const pt = path.getPointAtLength(len)
        head.setAttribute('cx', pt.x)
        head.setAttribute('cy', pt.y)
        head.style.opacity = p > 0.002 && p < 0.995 ? 1 : 0
        end.classList.toggle('is-lit', p > 0.98)
      }

      build()
      ScrollTrigger.addEventListener('refresh', build)

      if (reduced) {
        draw(total)
        return () => ScrollTrigger.removeEventListener('refresh', build)
      }

      const tick = () => {
        const mainTop = main.getBoundingClientRect().top
        const targetY = -mainTop + window.innerHeight * 0.62
        const target = lengthAt(targetY)
        const next = current + (target - current) * 0.1
        if (Math.abs(next - current) > 0.05) {
          current = next
          draw(current)
        }
      }
      gsap.ticker.add(tick)
      draw(0)

      return () => {
        gsap.ticker.remove(tick)
        ScrollTrigger.removeEventListener('refresh', build)
      }
    },
    { dependencies: [isMobile, reduced], revertOnUpdate: true },
  )

  return (
    <svg ref={svgRef} className="spiral" aria-hidden="true" focusable="false" preserveAspectRatio="none">
      <path className="spiral-glow" pathLength="1" />
      <path className="spiral-line" pathLength="1" />
      <circle className="spiral-end" r="5" />
      <circle className="spiral-head" r="3.5" />
    </svg>
  )
}
