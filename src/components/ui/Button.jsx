import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

// Buttons follow the brand's "Website Elements" page: fully rounded, Poppins Medium.
// Navy leads (primary), outlined (secondary), Slate supports (supporting).
const variants = {
  primary: 'bg-navy text-white border-navy hover:bg-ink hover:border-ink',
  secondary: 'bg-transparent text-navy border-navy hover:bg-navy hover:text-white',
  supporting: 'bg-slateblue text-white border-slateblue hover:bg-navy hover:border-navy',
  // for use on Navy grounds
  inverse: 'bg-paper text-navy border-paper hover:bg-white hover:border-white',
  'inverse-outline': 'bg-transparent text-white border-white/70 hover:bg-white hover:text-navy hover:border-white',
}

const sizes = {
  md: 'h-11 px-6 text-sm',
  lg: 'h-12 px-7 text-[0.9375rem]',
}

export default function Button({
  to,
  href,
  variant = 'primary',
  size = 'md',
  arrow = false,
  className = '',
  children,
  ...rest
}) {
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] font-medium whitespace-nowrap transition-colors duration-200 ${variants[variant]} ${sizes[size]} ${className}`
  const content = (
    <>
      {children}
      {arrow && (
        <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
      )}
    </>
  )
  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {content}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {content}
      </a>
    )
  }
  return (
    <button type="button" className={cls} {...rest}>
      {content}
    </button>
  )
}

/** Text link with underline and arrow (brand "Text link"). */
export function TextLink({ to, href, children, className = '', ...rest }) {
  const cls = `group inline-flex items-center gap-2 border-b-[1.5px] border-navy pb-0.5 text-sm font-medium text-navy transition-colors hover:border-slateblue hover:text-slateblue ${className}`
  const inner = (
    <>
      {children}
      <ArrowRight size={15} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" />
    </>
  )
  return to ? (
    <Link to={to} className={cls} {...rest}>
      {inner}
    </Link>
  ) : (
    <a href={href} className={cls} {...rest}>
      {inner}
    </a>
  )
}
