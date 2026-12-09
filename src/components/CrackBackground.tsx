import { useMemo } from 'react'

type Crack = {
  points: number[][]
  opacity: number
}

function mulberry32(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function generateCrack(
  x: number,
  y: number,
  angle: number,
  length: number,
  r: () => number,
  cracks: Crack[],
  opacity: number,
  depth = 0,
) {
  const points = [[x, y]]
  let px = x
  let py = y
  let a = angle
  let remaining = length

  while (remaining > 8) {
    const seg = Math.min(remaining, 8 + r() * 22)
    a += (r() - 0.5) * 1.05
    px += Math.cos(a) * seg
    py += Math.sin(a) * seg
    points.push([px, py])
    remaining -= seg

    if (r() > 0.62 && remaining > 45 && depth < 6) {
      generateCrack(
        px,
        py,
        a + (r() - 0.5) * 1.7,
        remaining * (0.35 + r() * 0.3),
        r,
        cracks,
        opacity * 0.82,
        depth + 1,
      )
    }
  }

  if (points.length > 1) {
    cracks.push({ points, opacity })
  }
}

export function CrackBackground() {
  const cracks = useMemo(() => {
    const W = 1440
    const H = 900
    const out: Crack[] = []

    const sources = [
      { x: W * 0.14, y: H * 0.1, angles: [Math.PI / 2 + 0.4, Math.PI / 4, Math.PI * 0.92], len: 620, seed: 11 },
      { x: W * 0.86, y: H * 0.18, angles: [Math.PI * 0.72, Math.PI / 3, Math.PI * 0.55], len: 650, seed: 22 },
      { x: W * 0.52, y: H * 0.92, angles: [-Math.PI / 2.2, -Math.PI / 3.4, -Math.PI * 0.66], len: 760, seed: 33 },
      { x: W * 0.03, y: H * 0.62, angles: [0.25, Math.PI * 0.18, -0.45], len: 520, seed: 44 },
      { x: W * 0.97, y: H * 0.68, angles: [Math.PI - 0.35, Math.PI * 0.82, Math.PI * 0.62], len: 560, seed: 55 },
      { x: W * 0.62, y: H * 0.3, angles: [Math.PI * 1.4, Math.PI * 1.15], len: 420, seed: 66 },
    ]

    for (const src of sources) {
      const r = mulberry32(src.seed)
      for (const angle of src.angles) {
        generateCrack(src.x, src.y, angle, src.len * (0.8 + r() * 0.4), r, out, 0.1 + r() * 0.08)
      }
    }

    return out
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
      <svg
        className="h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {cracks.map((crack, i) => (
          <polyline
            key={i}
            points={crack.points.map((p) => p.join(',')).join(' ')}
            fill="none"
            stroke="rgb(244 245 247)"
            strokeWidth={0.75 + (i % 3) * 0.25}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={crack.opacity}
          />
        ))}
      </svg>
    </div>
  )
}
