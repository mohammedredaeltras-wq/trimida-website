import { useLang } from '../../i18n/LanguageContext.jsx'

export default function LanguageSwitch({ className = '' }) {
  const { lang, setLang, t } = useLang()
  return (
    <div
      role="group"
      aria-label={t.common.language}
      className={`inline-flex items-center rounded-full border border-cloud bg-paper p-0.5 text-xs font-medium ${className}`}
    >
      {[
        { code: 'en', label: 'EN', full: 'English' },
        { code: 'sl', label: 'SL', full: 'Slovenščina' },
      ].map(({ code, label, full }) => {
        const active = lang === code
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={active}
            aria-label={full}
            onClick={() => setLang(code)}
            className={`rounded-full px-3 py-1.5 tracking-wider transition-colors ${
              active ? 'bg-navy text-white' : 'text-slateblue hover:text-navy'
            }`}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}
