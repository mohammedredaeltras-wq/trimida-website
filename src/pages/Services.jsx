import { useEffect, useState } from 'react'
import { Info } from 'lucide-react'
import PageHero from '../components/sections/PageHero.jsx'
import Why from '../components/sections/Why.jsx'
import CtaBand from '../components/sections/CtaBand.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import Button from '../components/ui/Button.jsx'
import usePageMeta from '../hooks/usePageMeta.js'
import { useLang } from '../i18n/LanguageContext.jsx'

function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-25% 0px -60% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids])
  return active
}

export default function Services() {
  const { t } = useLang()
  const p = t.servicesPage
  usePageMeta(t.meta.services)
  const ids = t.services.map((s) => s.id)
  const active = useScrollSpy(ids)

  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} lead={p.lead} art="grid" />

      {/* local navigation */}
      <div className="sticky top-[4.5rem] z-30 border-b border-cloud bg-white/95 backdrop-blur">
        <nav aria-label={p.jumpTo} className="container-brand">
          <ul className="no-scrollbar flex gap-1 overflow-x-auto py-3 text-sm">
            {t.services.map((s) => {
              const on = active === s.id
              return (
                <li key={s.id} className="shrink-0">
                  <a
                    href={`#${s.id}`}
                    aria-current={on ? 'true' : undefined}
                    className={`flex items-center gap-2 rounded-full px-4 py-2 transition-colors ${
                      on ? 'bg-navy text-white' : 'text-slateblue hover:bg-paper hover:text-navy'
                    }`}
                  >
                    <span className={`text-xs font-light ${on ? 'text-mist' : 'text-slateblue'}`}>{s.number}</span>
                    <span className="hidden sm:inline">{s.title}</span>
                    <span className="sm:hidden">{s.title.split(/[ &]/)[0]}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>

      {t.services.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          tabIndex={-1}
          aria-labelledby={`${s.id}-title`}
          className={`py-16 outline-none lg:py-24 ${i % 2 ? 'bg-paper' : 'bg-white'}`}
          style={{ scrollMarginTop: '9.5rem' }}
        >
          <div className="container-brand grid gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <p className="text-6xl font-light leading-none text-slateblue sm:text-7xl">{s.number}</p>
              <h2 id={`${s.id}-title`} className="mt-6 text-[1.625rem] leading-[1.15] sm:text-3xl lg:text-[2rem]">
                {s.title}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slateblue">{s.intro}</p>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-7">
              <div className={`rounded-[var(--radius-card)] p-6 shadow-card sm:p-8 ${i % 2 ? 'bg-white' : 'bg-paper'}`}>
                <p className="label mb-5">{p.whatWeDo}</p>
                <ul className="divide-y divide-cloud">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-4 py-3.5 first:pt-0 last:pb-0">
                      <span className="mt-[0.55rem] h-2 w-2 shrink-0 bg-navy" aria-hidden="true" />
                      <span className="text-[0.9375rem] leading-relaxed text-ink">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {s.note && (
                <div className="mt-4 flex gap-4 rounded-[var(--radius-card)] border-l-[3px] border-slateblue bg-cloud/60 p-5">
                  <Info size={18} className="mt-0.5 shrink-0 text-slateblue" aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-navy">{s.note}</p>
                </div>
              )}

              <div className="mt-7">
                <Button to="/contact" variant="secondary" arrow>
                  {t.common.getInTouch}
                </Button>
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      <Why number="05" />
      <CtaBand showServices={false} />
    </>
  )
}
