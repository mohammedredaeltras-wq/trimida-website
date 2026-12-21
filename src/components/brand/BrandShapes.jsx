// Supporting brand elements drawn from the Brand Elements page: pyramid tiers, layered peaks,
// diagonal grid, and the triangle icon tile used on the website concept page.

/** Stepped horizontal bands from the symbol. `ghost` = single tone for use on navy. */
export function PyramidTiers({ variant = 'ghost', className = '' }) {
  const widths = [75, 123, 169, 216, 264]
  const tones = ['#5B7387', '#5B7387', '#5B7387', '#5B7387', '#5B7387']
  const toneSet = ['#AFB9C1', '#5B7387', '#1D3950', '#AFB9C1', '#5B7387', '#1D3950', '#AFB9C1', '#5B7387', '#1D3950']
  const bars = variant === 'tones' ? [...toneSet].reverse().map((c, i) => ({ w: 78 + i * 22, c })) : widths.map((w, i) => ({ w, c: tones[i] }))
  const h = variant === 'tones' ? 15 : 15
  const gap = variant === 'tones' ? 8 : 9
  const total = bars.length * h + (bars.length - 1) * gap
  const maxW = Math.max(...bars.map((b) => b.w))
  return (
    <svg viewBox={`0 0 ${maxW} ${total}`} className={className} aria-hidden="true" focusable="false">
      {bars.map((b, i) => (
        <rect
          key={i}
          x={(maxW - b.w) / 2}
          y={i * (h + gap)}
          width={b.w}
          height={h}
          fill={b.c}
          fillOpacity={variant === 'ghost' ? 0.55 : 1}
        />
      ))}
    </svg>
  )
}

/** Overlapping tonal peaks (Mist, Slate Blue, Navy). */
export function LayeredPeaks({ className = '' }) {
  return (
    <svg viewBox="0 0 270 225" className={className} aria-hidden="true" focusable="false" preserveAspectRatio="xMaxYMax meet">
      <polygon points="0,225 134,0 270,225" fill="#AFB9C1" />
      <polygon points="81,225 168,80 257,225" fill="#5B7387" />
      <polygon points="111,225 177,144 243,225" fill="#1D3950" />
    </svg>
  )
}

/** Diagonal grid: the wordmark's shared cut angle. */
export function DiagonalGrid({ className = '', id = 'diag' }) {
  return (
    <svg className={className} aria-hidden="true" focusable="false" width="100%" height="100%">
      <defs>
        <pattern id={id} width="56" height="56" patternUnits="userSpaceOnUse" patternTransform="rotate(-52)">
          <line x1="0" y1="0" x2="0" y2="56" stroke="#1D3950" strokeWidth="1.6" />
          <line x1="14" y1="0" x2="14" y2="56" stroke="#5B7387" strokeWidth="0.8" />
          <line x1="28" y1="0" x2="28" y2="56" stroke="#5B7387" strokeWidth="0.8" />
          <line x1="42" y1="0" x2="42" y2="56" stroke="#5B7387" strokeWidth="0.8" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}

/** Rounded tile with a white up-pointing triangle (icon tile from the website concept). */
export function TriangleTile({ tone = 'navy', size = 36, className = '' }) {
  const bg = { navy: '#1D3950', slate: '#5B7387', mist: '#AFB9C1' }[tone]
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-md ${className}`}
      style={{ width: size, height: size, background: bg }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" width={size * 0.5} height={size * 0.5}>
        <polygon points="12,3 22,21 2,21" fill="#fff" />
      </svg>
    </span>
  )
}

/** Small ▲ used as a separator, echoing the tagline lockup. */
export function PeakMark({ className = '' }) {
  return (
    <svg viewBox="0 0 10 9" width="9" height="8" className={className} aria-hidden="true" focusable="false">
      <polygon points="5,0 10,9 0,9" fill="currentColor" />
    </svg>
  )
}
