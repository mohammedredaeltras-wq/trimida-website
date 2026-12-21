import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import { useLang } from '../../i18n/LanguageContext.jsx'

export default function Intro() {
  const { t } = useLang()
  const s = t.intro
  return (
    <section className="section border-t border-cloud bg-white">
      <div className="container-brand grid gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <SectionHeading number="01" eyebrow={s.eyebrow} title={s.title} />
          <p className="mt-6 text-base leading-relaxed text-slateblue">{s.lead}</p>
        </Reveal>
        <div className="space-y-6 lg:col-span-7 lg:pt-2">
          {s.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 90}>
              <p
                className={
                  i === 0
                    ? 'text-lg leading-relaxed text-ink sm:text-xl'
                    : 'text-base leading-relaxed text-slateblue sm:text-lg'
                }
              >
                {p}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
