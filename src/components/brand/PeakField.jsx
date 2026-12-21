import { useMemo } from 'react'

// "Peak field": the brand's triangle pattern (Brand Elements, p.10). Up-pointing triangles on a
// staggered grid in Peak / Slate Blue / Mist over a Navy ground (ground supplied by the parent).
const PALETTE = ['#2B4A66', '#2B4A66', '#5B7387', '#5B7387', '#AFB9C1']
const W = 46
const H = 40

function mulberry32(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export default function PeakField({
  cols = 14,
  rows = 8,
  seed = 7,
  density = 0.6,
  fade = 'none', // 'top' | 'bottom' | 'none'
  skipTop = 0, // leave the top fraction of rows empty
  className = '',
  preserve = 'xMidYMid slice',
  style,
}) {
  const triangles = useMemo(() => {
    const rand = mulberry32(seed)
    const out = []
    for (let row = 0; row < rows; row++) {
      const t = rows > 1 ? row / (rows - 1) : 1
      let p = density
      if (fade === 'top') p = density * Math.pow(t, 1.25)
      if (fade === 'bottom') p = density * Math.pow(1 - t, 1.25)
      if (row / rows < skipTop) continue
      for (let c = -1; c <= cols; c++) {
        const keep = rand() <= p
        const color = PALETTE[Math.floor(rand() * PALETTE.length)]
        if (!keep) continue
        out.push({ x: c * W + (row % 2 ? W / 2 : 0), y: row * H, color })
      }
    }
    return out
  }, [cols, rows, seed, density, fade, skipTop])

  return (
    <svg
      viewBox={`0 0 ${cols * W} ${rows * H}`}
      preserveAspectRatio={preserve}
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      {triangles.map((tri, i) => (
        <polygon
          key={i}
          points={`${tri.x},${tri.y + H} ${tri.x + W},${tri.y + H} ${tri.x + W / 2},${tri.y}`}
          fill={tri.color}
          fillOpacity="0.9"
        />
      ))}
    </svg>
  )
}
