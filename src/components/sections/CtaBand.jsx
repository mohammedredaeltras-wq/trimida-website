import PeakField from '../brand/PeakField.jsx'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import { useLang } from '../../i18n/LanguageContext.jsx'

export default function CtaBand({ showServices = true }) {
  const { t } = useLang()
  const c = t.cta
  return (
    <section className="bg-white py-4 sm:py-8">
      <div className="container-brand">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-xl bg-navy px-6 py-14 sm:px-12 lg:px-16 lg:py-20">
            <PeakField
              cols={18}
              rows={8}
              seed={5}
              density={0.75}
              fade="bottom"
              className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-60 sm:opacity-100"
              style={{
                maskImage: 'linear-gradient(to right, transparent 25%, #000 85%)',
                WebkitMaskImage: 'linear-gradient(to right, transparent 25%, #000 85%)',
              }}
              preserve="xMidYMin slice"
            />
            <div className="max-w-2xl">
              <p className="label mb-5 !text-mist">{c.text}</p>
              <h2 className="!text-white text-[1.75rem] leading-[1.15] sm:text-4xl lg:text-[2.5rem]">{c.title}</h2>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button to="/contact" variant="inverse" size="lg" arrow>
                  {c.primary}
                </Button>
                {showServices && (
                  <Button to="/services" variant="inverse-outline" size="lg">
                    {c.secondary}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
