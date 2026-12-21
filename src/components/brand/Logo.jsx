import primary from '../../assets/logo/trimida-primary.svg'
import horizontal from '../../assets/logo/trimida-horizontal.svg'
import wordmark from '../../assets/logo/trimida-wordmark.svg'
import symbol from '../../assets/logo/trimida-symbol.svg'
import monogram from '../../assets/logo/trimida-monogram.svg'

// Approved master artwork, extracted unmodified from the brand deck.
// Never recoloured, stretched or restyled (see Logo Guidelines).
const sources = {
  primary: { src: primary, ratio: 357.6 / 211.0 },
  horizontal: { src: horizontal, ratio: 178.9 / 30.4 },
  wordmark: { src: wordmark, ratio: 174.0 / 25.8 },
  symbol: { src: symbol, ratio: 79.4 / 47.9 },
  monogram: { src: monogram, ratio: 74.5 / 35.8 },
}

export default function Logo({ variant = 'horizontal', className = '', height, alt = 'TRIMIDA', ...rest }) {
  const { src, ratio } = sources[variant]
  return (
    <img
      src={src}
      alt={alt}
      width={height ? Math.round(height * ratio) : undefined}
      height={height}
      className={`block select-none ${className}`}
      draggable="false"
      {...rest}
    />
  )
}
