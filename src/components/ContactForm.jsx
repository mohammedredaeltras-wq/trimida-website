import { useId, useRef, useState } from 'react'
import { AlertCircle, Check, Copy, Mail, Send } from 'lucide-react'
import Button from './ui/Button.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'
import { contact } from '../i18n/en.js'

const MAX = 1500
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const empty = { name: '', email: '', company: '', topic: '', message: '' }

function validate(values, errs) {
  const e = {}
  if (values.name.trim().length < 2) e.name = errs.name
  if (!EMAIL_RE.test(values.email.trim())) e.email = errs.email
  if (values.message.trim().length < 10) e.message = errs.message
  else if (values.message.length > MAX) e.message = errs.tooLong
  return e
}

function Field({ id, label, required, requiredLabel, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between text-sm font-medium text-navy">
        <span>{label}</span>
        {required && <span className="text-[0.6875rem] font-normal uppercase tracking-widest text-slateblue">{requiredLabel}</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 flex items-start gap-1.5 text-sm text-[#9b2c2c]">
          <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}

const inputBase =
  'w-full rounded-lg border bg-white px-4 py-3 text-[0.9375rem] text-ink placeholder:text-mist transition-colors focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20'

export default function ContactForm() {
  const { t, lang } = useLang()
  const c = t.contactPage
  const uid = useId()
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(null) // { href, text }
  const [copied, setCopied] = useState(null) // 'yes' | 'fail' | null
  const firstError = useRef(null)

  const id = (k) => `${uid}-${k}`
  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  function buildMail(v) {
    const L = c.mailLabels
    const lines = [`${L.name}: ${v.name.trim()}`, `${L.email}: ${v.email.trim()}`]
    if (v.company.trim()) lines.push(`${L.company}: ${v.company.trim()}`)
    if (v.topic) lines.push(`${L.topic}: ${v.topic}`)
    lines.push('', v.message.trim())
    const body = lines.join('\n')
    const subject = `${c.mailSubject}${v.topic ? ` – ${v.topic}` : ''}`
    const href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    return { href, text: `${subject}\n\n${body}` }
  }

  function onSubmit(e) {
    e.preventDefault()
    const found = validate(values, c.errors)
    setErrors(found)
    if (Object.keys(found).length) {
      requestAnimationFrame(() => firstError.current?.querySelector('[aria-invalid="true"]')?.focus())
      return
    }
    const mail = buildMail(values)
    setSent(mail)
    setCopied(null)
    window.location.href = mail.href
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(sent.text)
      setCopied('yes')
      setTimeout(() => setCopied(null), 2500)
    } catch {
      setCopied('fail')
    }
  }

  if (sent) {
    const s = c.success
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl bg-paper p-6 shadow-card sm:p-9"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white">
          <Check size={22} aria-hidden="true" />
        </span>
        <h2 className="mt-5 text-2xl">{s.title}</h2>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-slateblue">{s.text}</p>

        <pre
          lang={lang}
          className="mt-6 max-h-56 overflow-auto whitespace-pre-wrap break-words rounded-lg border border-cloud bg-white p-4 font-sans text-sm leading-relaxed text-ink"
        >
          {sent.text}
        </pre>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button href={sent.href}>
            <Mail size={16} aria-hidden="true" /> {s.open}
          </Button>
          <Button variant="secondary" onClick={copy}>
            {copied === 'yes' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            {copied === 'yes' ? s.copied : s.copy}
          </Button>
          <Button
            variant="supporting"
            onClick={() => {
              setSent(null)
              setValues(empty)
            }}
          >
            {s.another}
          </Button>
        </div>
        {copied === 'fail' && (
          <p role="alert" className="mt-4 text-sm text-[#9b2c2c]">
            {s.copyFail}
          </p>
        )}
      </div>
    )
  }

  const hasErrors = Object.values(errors).some(Boolean)
  const border = (k) => (errors[k] ? 'border-[#b94a4a]' : 'border-mist')
  const remaining = MAX - values.message.length

  return (
    <form noValidate onSubmit={onSubmit} className="rounded-xl bg-paper p-6 shadow-card sm:p-9" ref={firstError}>
      <h2 className="text-2xl">{c.formTitle}</h2>
      <p className="mt-2 text-[0.9375rem] text-slateblue">{c.formIntro}</p>

      {hasErrors && (
        <p role="alert" className="mt-5 flex items-center gap-2 rounded-lg bg-[#f7e9e9] px-4 py-3 text-sm text-[#7d2323]">
          <AlertCircle size={16} aria-hidden="true" /> {c.errors.summary}
        </p>
      )}

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <Field id={id('name')} label={c.fields.name} required requiredLabel={c.required} error={errors.name}>
          <input
            id={id('name')}
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={set('name')}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${id('name')}-error` : undefined}
            className={`${inputBase} ${border('name')}`}
          />
        </Field>
        <Field id={id('email')} label={c.fields.email} required requiredLabel={c.required} error={errors.email}>
          <input
            id={id('email')}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={set('email')}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${id('email')}-error` : undefined}
            className={`${inputBase} ${border('email')}`}
          />
        </Field>
        <Field id={id('company')} label={c.fields.company}>
          <input
            id={id('company')}
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={set('company')}
            className={`${inputBase} border-mist`}
          />
        </Field>
        <Field id={id('topic')} label={c.fields.topic}>
          <select
            id={id('topic')}
            name="topic"
            value={values.topic}
            onChange={set('topic')}
            className={`${inputBase} border-mist ${values.topic ? '' : 'text-slateblue'}`}
          >
            <option value="">{c.topicPlaceholder}</option>
            {c.topics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field id={id('message')} label={c.fields.message} required requiredLabel={c.required} error={errors.message}>
            <textarea
              id={id('message')}
              name="message"
              rows={6}
              value={values.message}
              onChange={set('message')}
              placeholder={c.fields.messagePlaceholder}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? `${id('message')}-error` : `${id('message')}-count`}
              className={`${inputBase} resize-y ${border('message')}`}
            />
          </Field>
          <p
            id={`${id('message')}-count`}
            className={`mt-1.5 text-right text-xs ${remaining < 0 ? 'text-[#9b2c2c]' : 'text-slateblue'}`}
          >
            {remaining} {c.charactersLeft}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-xs leading-relaxed text-slateblue">{c.privacy}</p>
        <Button type="submit" size="lg" className="shrink-0">
          <Send size={16} aria-hidden="true" /> {c.send}
        </Button>
      </div>
    </form>
  )
}
