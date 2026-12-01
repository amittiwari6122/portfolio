/**
 * Path generators that always output the SAME command structure
 * (M + 4 cubic segments + Z). Because the number of values matches,
 * GSAP can interpolate between any two shapes with a plain attr tween —
 * no paid morph plugin required.
 */
const f = (n) => n.toFixed(3)

function toPath(points, controls) {
  let d = `M ${f(points[0][0])} ${f(points[0][1])}`
  for (let i = 0; i < 4; i++) {
    const [a, b] = controls[i]
    const e = points[(i + 1) % 4]
    d += ` C ${f(a[0])} ${f(a[1])} ${f(b[0])} ${f(b[1])} ${f(e[0])} ${f(e[1])}`
  }
  return `${d} Z`
}

/** Ellipse / blob. wobble scales each of the 4 anchor radii. */
export function ellipse(cx, cy, rx, ry, wobble = [1, 1, 1, 1], k = 0.5523) {
  const [t, r, b, l] = wobble
  const p = [
    [cx, cy - ry * t],
    [cx + rx * r, cy],
    [cx, cy + ry * b],
    [cx - rx * l, cy],
  ]
  const c = [
    [[p[0][0] + rx * k * t, p[0][1]], [p[1][0], p[1][1] - ry * k * r]],
    [[p[1][0], p[1][1] + ry * k * r], [p[2][0] + rx * k * b, p[2][1]]],
    [[p[2][0] - rx * k * b, p[2][1]], [p[3][0], p[3][1] + ry * k * l]],
    [[p[3][0], p[3][1] - ry * k * l], [p[0][0] - rx * k * t, p[0][1]]],
  ]
  return toPath(p, c)
}

/** Rounded rectangle-like shape (controls sit on the corners). */
export function rect(cx, cy, hw, hh) {
  const p = [
    [cx, cy - hh],
    [cx + hw, cy],
    [cx, cy + hh],
    [cx - hw, cy],
  ]
  const tr = [cx + hw, cy - hh]
  const br = [cx + hw, cy + hh]
  const bl = [cx - hw, cy + hh]
  const tl = [cx - hw, cy - hh]
  return toPath(p, [[tr, tr], [br, br], [bl, bl], [tl, tl]])
}

/** Shapes for the Projects intro morph (viewBox 0 0 800 500) */
export const MORPH = {
  circle: ellipse(400, 250, 150, 150),
  square: rect(400, 250, 150, 150),
  blob: ellipse(400, 250, 175, 140, [1.18, 0.82, 1.12, 0.9], 0.72),
  line: rect(400, 250, 330, 0.6),
  frame: rect(400, 250, 340, 205),
}

/** Blob masks for liquid image reveals (objectBoundingBox 0…1) */
export const LIQUID = {
  seed: ellipse(0.5, 0.58, 0.05, 0.045, [1.2, 0.8, 1.1, 0.9], 0.7),
  grow: ellipse(0.5, 0.55, 0.38, 0.34, [1.15, 0.85, 1.2, 0.8], 0.75),
  full: ellipse(0.5, 0.5, 0.86, 0.86),
}
