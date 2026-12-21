import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import { TextLink } from '../ui/Button.jsx'
import { TriangleTile } from '../brand/BrandShapes.jsx'
import { useLang } from '../../i18n/LanguageContext.jsx'

const tones = ['navy', 'slate', 'mist', 'navy']

export default function ServicesGrid() {
  const { t } = useLang()
  return (
    <section className="section bg-paper" aria-labelledby="services-heading">
      <div className="container-brand">
        <Reveal>
          <SectionHeading
            number="02"
            eyebrow={t.servicesSection.eyebrow}
            title={t.servicesSection.title}
            className="max-w-3xl"
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-14 lg:gap-6">
          {t.services.map((s, i) => (
            <Reveal key={s.id} delay={(i % 2) * 90}>
              <article className="group flex h-full flex-col rounded-[var(--radius-card)] bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-8">
                <div className="flex items-center justify-between">
                  <TriangleTile tone={tones[i]} size={40} />
                  <span className="text-3xl font-light text-slateblue">{s.number}</span>
                </div>
                <h3 className="mt-7 text-xl leading-snug sm:text-[1.375rem]">{s.title}</h3>
                <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-slateblue">{s.short}</p>
                <div className="mt-7">
                  <TextLink to={`/services#${s.id}`}>{t.common.learnMore}</TextLink>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
