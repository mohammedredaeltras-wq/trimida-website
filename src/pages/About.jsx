import PageHero from '../components/sections/PageHero.jsx'
import Approach from '../components/sections/Approach.jsx'
import Vision from '../components/sections/Vision.jsx'
import CtaBand from '../components/sections/CtaBand.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { TriangleTile, PyramidTiers } from '../components/brand/BrandShapes.jsx'
import { Info } from 'lucide-react'
import usePageMeta from '../hooks/usePageMeta.js'
import { useLang } from '../i18n/LanguageContext.jsx'

function NameSection() {
  const { t } = useLang()
  const n = t.name
  const partColor = ['text-navy', 'text-slateblue', 'text-mist']
  return (
    <section className="section border-t border-cloud bg-white">
      <div className="container-brand grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          <SectionHeading number="02" eyebrow={n.eyebrow} title={n.title} />
          <p className="mt-6 text-base leading-relaxed text-slateblue sm:text-lg">{n.text}</p>

          <div className="mt-10">
            <p className="text-[3.25rem] font-bold leading-none tracking-tight sm:text-7xl">
              <span className="sr-only">TRIMIDA</span>
              {n.parts.map((p, i) => (
                <span key={p.part} className={partColor[i]} aria-hidden="true">
                  {p.part}
                </span>
              ))}
            </p>
            <dl className="mt-3 grid max-w-md grid-cols-3 gap-3 text-xs">
              {n.parts.map((p, i) => (
                <div key={p.part} className={`border-t-2 pt-2 ${['border-navy', 'border-slateblue', 'border-mist'][i]}`}>
                  <dt className={`font-medium ${i === 2 ? 'text-slateblue' : 'text-navy'}`}>{p.from}</dt>
                  <dd className="text-slateblue">{p.meaning}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-6">
          <div className="flex flex-col items-stretch">
            {n.cards.map((c, i) => (
              <div key={c.title} className="contents">
                <div className="flex items-center justify-between gap-6 rounded-[var(--radius-card)] bg-paper p-6 shadow-card sm:p-8">
                  <div className="max-w-[16rem]">
                    <h3 className="text-xl uppercase tracking-tight">{c.title}</h3>
                    <p className="mt-1 text-xs font-medium text-slateblue">{c.kind}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slateblue">{c.text}</p>
                  </div>
                  <div className="w-28 shrink-0 sm:w-36" aria-hidden="true">
                    {i === 0 ? (
                      <svg viewBox="0 0 175 80" className="w-full">
                        <polygon points="0,80 55,0 110,80" fill="#1D3950" />
                        <polygon points="55,80 105,22 155,80" fill="#5B7387" />
                        <polygon points="100,80 138,34 175,80" fill="#AFB9C1" />
                      </svg>
                    ) : (
                      <PyramidTiers variant="tones" className="w-full" />
                    )}
                  </div>
                </div>
                {i === 0 && (
                  <div className="relative my-1 flex flex-col items-center" aria-hidden="true">
                    <span className="h-5 border-l-2 border-dashed border-slateblue" />
                    <span className="label rounded-full bg-navy px-5 py-2 !text-white">{n.oneIdentity}</span>
                    <span className="h-5 border-l-2 border-dashed border-slateblue" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function About() {
  const { t } = useLang()
  const a = t.about
  usePageMeta(t.meta.about)

  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.title} lead={a.lead} art="peaks" />

      <section className="section bg-white">
        <div className="container-brand grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-7">
            <p className="flex items-center gap-3 text-slateblue">
              <span className="text-base font-light tracking-wide">01</span>
              <span className="label">{a.storyLabel}</span>
            </p>
            {a.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 80}>
                <p className={i === 0 ? 'text-lg leading-relaxed text-ink sm:text-xl' : 'text-base leading-relaxed text-slateblue sm:text-lg'}>
                  {p}
                </p>
              </Reveal>
            ))}
            <Reveal delay={160}>
              <div className="flex gap-4 rounded-[var(--radius-card)] border-l-[3px] border-navy bg-paper p-5 sm:p-6">
                <Info size={20} className="mt-0.5 shrink-0 text-navy" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-slateblue">{a.note}</p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={100} className="lg:col-span-5">
            <ul className="space-y-4">
              {a.pillars.map((p, i) => (
                <li
                  key={p}
                  className="flex items-center gap-4 rounded-[var(--radius-card)] bg-paper px-6 py-5 shadow-card"
                >
                  <TriangleTile tone={['navy', 'slate', 'mist'][i]} size={36} />
                  <span className="text-xl font-bold tracking-tight text-navy">{p}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <NameSection />
      <Approach number="03" />
      <Vision number="04" />
      <CtaBand />
    </>
  )
}
