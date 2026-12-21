import PeakField from '../components/brand/PeakField.jsx'
import Button from '../components/ui/Button.jsx'
import usePageMeta from '../hooks/usePageMeta.js'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function NotFound() {
  const { t } = useLang()
  usePageMeta(t.meta.notFound)
  const n = t.notFound
  return (
    <section className="relative isolate overflow-hidden bg-paper">
      <div className="container-brand py-20 lg:py-32">
        <p className="text-[6rem] font-bold leading-none tracking-tight text-slateblue sm:text-[9rem]">{n.eyebrow}</p>
        <h1 className="mt-4 max-w-xl text-3xl sm:text-4xl">{n.title}</h1>
        <p className="mt-4 max-w-md text-slateblue">{n.text}</p>
        <div className="mt-8">
          <Button to="/" arrow>
            {n.cta}
          </Button>
        </div>
      </div>
      <PeakField cols={20} rows={3} seed={3} density={0.7} className="block h-24 w-full bg-navy sm:h-32" />
    </section>
  )
}
