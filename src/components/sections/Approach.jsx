import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import PeakField from '../brand/PeakField.jsx'
import { useLang } from '../../i18n/LanguageContext.jsx'

// Four steps rise like the stepped tiers of the symbol, lightening toward the peak.
const steps = [
  { bg: 'bg-peak', fg: 'text-white', fgImportant: '!text-white', sub: 'text-mist', num: 'text-mist/70', lift: 'lg:mt-24' },
  { bg: 'bg-slateblue', fg: 'text-white', fgImportant: '!text-white', sub: 'text-white/90', num: 'text-white/60', lift: 'lg:mt-16' },
  { bg: 'bg-mist', fg: 'text-navy', fgImportant: '!text-navy', sub: 'text-ink/80', num: 'text-navy/70', lift: 'lg:mt-8' },
  { bg: 'bg-paper', fg: 'text-navy', fgImportant: '!text-navy', sub: 'text-slateblue', num: 'text-slateblue', lift: 'lg:mt-0' },
]

export default function Approach({ number = '04' }) {
  const { t } = useLang()
  const a = t.approach
  return (
    <section className="section relative isolate overflow-hidden bg-navy">
      <PeakField
        cols={16}
        rows={7}
        seed={23}
        density={0.35}
        fade="top"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full w-full opacity-30"
        preserve="xMidYMin slice"
      />
      <div className="container-brand">
        <Reveal>
          <SectionHeading
            tone="dark"
            number={number}
            eyebrow={a.eyebrow}
            title={a.title}
            lead={a.lead}
            className="max-w-2xl"
          />
        </Reveal>

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:items-stretch lg:gap-5">
          {a.steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 110} className={`flex ${steps[i].lift}`}>
              <div className={`flex w-full flex-col rounded-lg p-6 lg:min-h-[15rem] ${steps[i].bg}`}>
                <span className={`text-4xl font-light leading-none ${steps[i].num}`}>{i + 1}</span>
                <h3 className={`mt-auto pt-10 text-xl ${steps[i].fgImportant}`}>{s.title}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${steps[i].sub}`}>{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
