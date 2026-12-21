import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from '../brand/Logo.jsx'
import Button from '../ui/Button.jsx'
import LanguageSwitch from './LanguageSwitch.jsx'
import { PeakMark } from '../brand/BrandShapes.jsx'
import { useLang } from '../../i18n/LanguageContext.jsx'

export default function Header() {
  const { t } = useLang()
  // menu is open only for the route it was opened on, so navigating closes it
  const { pathname } = useLocation()
  const [openAt, setOpenAt] = useState(null)
  const open = openAt === pathname
  const setOpen = (v) => setOpenAt((cur) => ((typeof v === 'function' ? v(cur === pathname) : v) ? pathname : null))
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // lock page scroll and support Escape while the menu is open
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setOpenAt(null)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const linkClass = ({ isActive }) =>
    `relative py-2 text-sm transition-colors ${
      isActive ? 'font-medium text-ink' : 'text-slateblue hover:text-navy'
    }`

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-shadow ${
        scrolled ? 'border-cloud shadow-[0_8px_24px_-18px_rgb(15_34_51/0.5)]' : 'border-cloud'
      }`}
    >
      <div className="container-brand flex h-[4.5rem] items-center justify-between gap-6">
        <Link to="/" aria-label={t.common.homeLabel} className="shrink-0">
          <Logo variant="horizontal" height={30} alt="TRIMIDA" className="h-[26px] w-auto sm:h-[30px]" />
        </Link>

        <nav aria-label={t.common.primaryNav} className="hidden items-center gap-9 lg:flex">
          {t.nav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass}>
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <PeakMark className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 text-navy" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <LanguageSwitch />
          <Button to="/contact">{t.common.getInTouch}</Button>
        </div>

        <button
          type="button"
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-navy transition-colors hover:bg-paper lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t.common.closeMenu : t.common.openMenu}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-cloud bg-white lg:hidden"
      >
        <nav aria-label={t.common.primaryNav} className="container-brand flex flex-col py-6">
          {t.nav.map((item, i) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex items-baseline gap-4 border-b border-cloud py-5 text-2xl font-bold tracking-tight ${
                  isActive ? 'text-navy' : 'text-slateblue'
                }`
              }
            >
              <span className="text-sm font-light text-slateblue">0{i + 1}</span>
              {item.label}
            </NavLink>
          ))}
          <div className="mt-8 flex flex-col gap-5">
            <Button to="/contact" size="lg" className="w-full">
              {t.common.getInTouch}
            </Button>
            <div className="flex items-center justify-between">
              <span className="label">{t.common.language}</span>
              <LanguageSwitch />
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
}
