import { Link } from 'react-router-dom'
import Logo from '../brand/Logo.jsx'
import { useLang } from '../../i18n/LanguageContext.jsx'
import { contact } from '../../i18n/en.js'

const YEAR = new Date().getFullYear()

export default function Footer() {
  const { t, lang } = useLang()

  return (
    <footer className="bg-cloud text-ink">
      <div className="container-brand grid gap-12 py-14 md:grid-cols-12 lg:py-16">
        <div className="md:col-span-12 lg:col-span-4">
          <Link to="/" aria-label={t.common.homeLabel} className="inline-block">
            <Logo variant="horizontal" height={32} className="h-8 w-auto" />
          </Link>
          <p className="mt-5 text-sm font-medium text-navy">{t.common.descriptor}</p>
          <p className="label mt-3 !text-navy" lang={lang === 'sl' ? 'en' : undefined}>{t.common.tagline}</p>
        </div>

        <nav aria-label={t.footer.navigate} className="md:col-span-3 lg:col-span-2">
          <h2 className="label mb-4 !text-navy">{t.footer.navigate}</h2>
          <ul className="space-y-2.5 text-sm">
            {t.nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-navy transition-colors hover:text-slateblue">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-5 lg:col-span-3">
          <h2 className="label mb-4 !text-navy">{t.footer.services}</h2>
          <ul className="space-y-2.5 text-sm">
            {t.services.map((s) => (
              <li key={s.id}>
                <Link
                  to={`/services#${s.id}`}
                  className="text-navy transition-colors hover:text-slateblue"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <address className="not-italic md:col-span-4 lg:col-span-3">
          <h2 className="label mb-4 !text-navy">{t.footer.contact}</h2>
          <ul className="space-y-2.5 text-sm text-navy">
            <li>
              {contact.addressLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </li>
            <li>
              <a href={contact.phoneHref} className="transition-colors hover:text-slateblue">
                {contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="transition-colors hover:text-slateblue">
                {contact.email}
              </a>
            </li>
            <li>
              <a
                href={contact.websiteHref}
                className="transition-colors hover:text-slateblue"
                target="_blank"
                rel="noopener noreferrer"
              >
                {contact.website}
              </a>
            </li>
          </ul>
        </address>
      </div>

      <div className="border-t border-mist/60">
        <div className="container-brand flex flex-col items-start justify-between gap-2 py-5 text-xs text-navy sm:flex-row sm:items-center">
          <p>
            © {YEAR} TRIMIDA. {t.footer.rights}
          </p>
          <p className="label !text-navy" lang={lang === 'sl' ? 'en' : undefined}>{t.common.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
