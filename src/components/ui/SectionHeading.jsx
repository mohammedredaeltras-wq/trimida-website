/** Section opener in the brand deck style: light number / spaced label, then a Poppins Bold headline. */
export default function SectionHeading({
  number,
  eyebrow,
  title,
  lead,
  as: Tag = 'h2',
  tone = 'light', // 'light' ground or 'dark' ground
  className = '',
  titleClassName = '',
}) {
  const dark = tone === 'dark'
  return (
    <div className={className}>
      {(number || eyebrow) && (
        <p className={`mb-4 flex items-center gap-3 ${dark ? 'text-mist' : 'text-slateblue'}`}>
          {number && <span className="text-base font-light tracking-wide">{number}</span>}
          {eyebrow && (
            <span className={`label ${dark ? '!text-mist' : ''}`}>{eyebrow}</span>
          )}
        </p>
      )}
      <Tag
        className={`text-[1.75rem] leading-[1.15] sm:text-4xl lg:text-[2.5rem] ${dark ? '!text-white' : ''} ${titleClassName}`}
      >
        {title}
      </Tag>
      {lead && (
        <p className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${dark ? 'text-mist' : 'text-slateblue'}`}>
          {lead}
        </p>
      )}
    </div>
  )
}
