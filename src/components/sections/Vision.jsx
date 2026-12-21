import Reveal from '../ui/Reveal.jsx'
import { LayeredPeaks } from '../brand/BrandShapes.jsx'
import { useLang } from '../../i18n/LanguageContext.jsx'

export default function Vision({ number = '05' }) {
  const { t } = useLang()
  return (
    <section className="relative isolate overflow-hidden bg-cloud">
      <LayeredPeaks className="pointer-events-none absolute bottom-0 right-0 -z-10 h-[78%] w-auto max-w-[70%] opacity-50 sm:opacity-100 lg:h-[92%]" />
      <div className="container-brand section">
        <Reveal className="max-w-3xl">
          <p className="mb-5 flex items-center gap-3 text-navy">
            <span className="text-base font-light tracking-wide">{number}</span>
            <span className="label !text-navy">{t.vision.eyebrow}</span>
          </p>
          <p className="text-[1.5rem] font-bold leading-[1.3] tracking-tight text-navy sm:text-3xl lg:text-[2rem]">
            {t.vision.text}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
