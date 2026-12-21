import { ExternalLink, Globe, Mail, MapPin, Phone } from 'lucide-react'
import PageHero from '../components/sections/PageHero.jsx'
import ContactForm from '../components/ContactForm.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import usePageMeta from '../hooks/usePageMeta.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import { contact } from '../i18n/en.js'

function Row({ icon: Icon, label, children }) {
  return (
    <li className="flex gap-4 py-5 first:pt-0 last:pb-0">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-navy text-white">
        <Icon size={18} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="label">{label}</p>
        <div className="mt-1 text-[0.9375rem] leading-relaxed text-navy">{children}</div>
      </div>
    </li>
  )
}

export default function Contact() {
  const { t } = useLang()
  const c = t.contactPage
  usePageMeta(t.meta.contact)

  const link = 'break-words font-medium underline decoration-mist decoration-2 underline-offset-4 transition-colors hover:text-slateblue hover:decoration-slateblue'

  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} lead={c.lead} art="field" compact />

      <section className="section bg-white">
        <div className="container-brand grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <h2 className="text-2xl">{c.detailsTitle}</h2>
            <address className="mt-7 not-italic">
              <ul className="divide-y divide-cloud rounded-xl border border-cloud bg-white p-6 shadow-card">
                <Row icon={MapPin} label={c.address}>
                  {contact.addressLines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                  <a
                    href={contact.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm text-slateblue transition-colors hover:text-navy"
                  >
                    {c.openMap}
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </Row>
                <Row icon={Phone} label={c.phone}>
                  <a href={contact.phoneHref} className={link}>
                    {contact.phone}
                  </a>
                </Row>
                <Row icon={Mail} label={c.email}>
                  <a href={`mailto:${contact.email}`} className={link}>
                    {contact.email}
                  </a>
                </Row>
                <Row icon={Globe} label={c.website}>
                  <a href={contact.websiteHref} target="_blank" rel="noopener noreferrer" className={link}>
                    {contact.website}
                  </a>
                </Row>
              </ul>
            </address>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  )
}
