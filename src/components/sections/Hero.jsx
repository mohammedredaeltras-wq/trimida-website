import PeakField from '../brand/PeakField.jsx'
import { PyramidTiers, PeakMark } from '../brand/BrandShapes.jsx'
import Button from '../ui/Button.jsx'
import { useLang } from '../../i18n/LanguageContext.jsx'

export default function Hero() {
  const { t, lang } = useLang()
  const h = t.hero

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="container-brand grid items-stretch gap-10 py-10 sm:py-14 lg:grid-cols-12 lg:gap-14 lg:py-20">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="label mb-6" lang={lang === 'sl' ? 'en' : undefined}>{h.eyebrow}</p>
          <h1 className="text-[2.25rem] leading-[1.08] sm:text-5xl lg:text-[3.5rem]">{h.title}</h1>

          <ul className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium text-navy">
            {h.labels.map((l, i) => (
              <li key={l} className="flex items-center gap-3">
                {i > 0 && <PeakMark className="text-mist" />}
                {l}
              </li>
            ))}
          </ul>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slateblue sm:text-lg">{h.lead}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button to="/contact" size="lg" arrow>
              {h.primary}
            </Button>
            <Button to="/services" variant="secondary" size="lg">
              {h.secondary}
            </Button>
          </div>
        </div>

        {/* Brand artwork: pyramid tiers over the peak field, as on the brand cover */}
        <div className="lg:col-span-6">
          <div className="relative isolate aspect-[4/3] overflow-hidden md:aspect-[16/9] rounded-xl bg-navy shadow-card lg:aspect-auto lg:h-full lg:min-h-[30rem]">
            <PeakField
              cols={13}
              rows={9}
              seed={11}
              density={0.82}
              fade="top"
              skipTop={0.45}
              className="absolute inset-0 h-full w-full"
              preserve="xMidYMax slice"
              style={{ maskImage: 'linear-gradient(to bottom, transparent 0%, transparent 40%, #000 68%)', WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, transparent 40%, #000 68%)' }}
            />
            <PyramidTiers className="absolute left-1/2 top-[8%] w-[38%] -translate-x-1/2" />

            <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6 sm:right-auto sm:max-w-[19rem]">
              <div className="rounded-lg bg-white px-5 py-4 shadow-[0_18px_30px_-16px_rgb(15_34_51/0.7)]">
                <p className="text-sm font-bold text-navy">{h.artCaption}</p>
                <p className="label mt-1.5">{h.artPlace}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
