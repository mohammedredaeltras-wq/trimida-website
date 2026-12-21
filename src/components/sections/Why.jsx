import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import { TriangleTile } from '../brand/BrandShapes.jsx'
import { useLang } from '../../i18n/LanguageContext.jsx'

const tones = ['navy', 'slate', 'mist']

export default function Why({ number = '03', tint = 'white' }) {
  const { t } = useLang()
  const w = t.why
  return (
    <section className={`section ${tint === 'paper' ? 'bg-paper' : 'bg-white'}`}>
      <div className="container-brand">
        <Reveal>
          <SectionHeading number={number} eyebrow={w.eyebrow} title={w.title} className="max-w-3xl" />
        </Reveal>

        <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-y-14">
          {w.items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={(i % 3) * 80} className="border-t-2 border-navy pt-6">
              <div className="flex items-center gap-3">
                <TriangleTile tone={tones[i % 3]} size={28} />
                <h3 className="text-lg">{item.title}</h3>
              </div>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-slateblue">{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
