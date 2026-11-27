import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Menu,
  UserRound,
  X,
} from 'lucide-react'
import Logo from './Logo'
import Instagram from './Instagram'
import { navLinks, site } from '../data/site'
import { useAuth } from '../context/AuthContext'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState('inicio')
  const [menuOpen, setMenuOpen] = useState(false)
  const { user } = useAuth()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10)
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)

      const marker = window.scrollY + 160
      let current = navLinks[0].href.slice(1)
      navLinks.forEach((link) => {
        const el = document.getElementById(link.href.slice(1))
        if (el && el.getBoundingClientRect().top + window.scrollY <= marker) {
          current = link.href.slice(1)
        }
      })
      setActive(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('menu-open')
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  return (
    <>
      <header className="sticky top-0 z-50">
        <div className="hidden bg-forest-950 text-cream-100/70 lg:block">
          <div className="container-x flex items-center justify-between py-2 text-[0.66rem] font-semibold tracking-[0.12em] uppercase">
            <p className="flex items-center gap-2">
              <MapPin className="size-3 text-gold-400" aria-hidden="true" />
              Apatzingán, Michoacán
              <span className="mx-1 text-cream-100/25">/</span>
              Innovación alimentaria mexicana
            </p>
            <div className="flex items-center gap-5">
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2 transition hover:text-gold-300"
              >
                <Mail className="size-3 text-gold-400" aria-hidden="true" />
                {site.email}
              </a>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 transition hover:text-gold-300"
              >
                <Instagram className="size-3 text-gold-400" aria-hidden="true" />
                {site.instagramHandle}
              </a>
            </div>
          </div>
        </div>

        <div
          className={`border-b transition-all duration-500 ${
            scrolled
              ? 'border-forest-900/10 bg-cream-100/92 shadow-[0_12px_40px_-30px_rgba(6,24,18,0.65)] backdrop-blur-xl'
              : 'border-transparent bg-cream-100/75 backdrop-blur-md'
          }`}
        >
          <div className="container-x flex h-[4.6rem] items-center justify-between gap-4">
            <a
              href="#inicio"
              className="shrink-0 transition-opacity hover:opacity-80"
              aria-label="K’áax, ir al inicio"
            >
              <Logo />
            </a>

            <nav aria-label="Navegación principal" className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => {
                const id = link.href.slice(1)
                const isActive = active === id
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative rounded-full px-3.5 py-2 text-[0.8rem] font-semibold transition-colors duration-300 ${
                      isActive
                        ? 'text-forest-900'
                        : 'text-forest-800/65 hover:text-forest-900'
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-gold-500 transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </a>
                )
              })}
            </nav>

            <div className="flex items-center gap-2">
              <Link
                to={user ? '/cuenta' : '/login'}
                className="btn btn-primary hidden !px-5 !py-2.5 !text-[0.78rem] sm:inline-flex"
              >
                {user ? (
                  <>
                    <UserRound className="size-4" aria-hidden="true" />
                    Mi cuenta
                  </>
                ) : (
                  <>
                    Iniciar sesión
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </>
                )}
              </Link>

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="inline-flex size-11 items-center justify-center rounded-full border border-forest-900/15 text-forest-900 transition hover:bg-forest-900 hover:text-cream-50 lg:hidden"
                aria-label="Abrir menú de navegación"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
              >
                <Menu className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div
          className="scroll-progress"
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden="true"
        />
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[70] lg:hidden ${menuOpen ? 'visible' : 'invisible'}`}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 h-full w-full bg-forest-950/55 backdrop-blur-sm transition-opacity duration-500 ${
            menuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          aria-label="Cerrar menú"
        />
        <div
          className={`absolute inset-y-0 right-0 flex w-full max-w-[24rem] flex-col bg-cream-100 shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-forest-900/10 px-6 py-5">
            <Logo tagline={false} />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="inline-flex size-11 items-center justify-center rounded-full border border-forest-900/15 text-forest-900 transition hover:bg-forest-900 hover:text-cream-50"
              aria-label="Cerrar menú"
              tabIndex={menuOpen ? 0 : -1}
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-6 py-8" aria-label="Navegación móvil">
            <p className="eyebrow mb-5">
              <span className="eyebrow-line" aria-hidden="true" />
              Explora
            </p>
            <ul className="space-y-1">
              {navLinks.map((link, index) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    tabIndex={menuOpen ? 0 : -1}
                    className="group flex items-baseline justify-between border-b border-forest-900/8 py-3.5"
                  >
                    <span className="font-display text-2xl text-forest-900 transition group-hover:text-gold-600">
                      {link.label}
                    </span>
                    <span className="text-[0.65rem] font-bold tracking-widest text-forest-900/35">
                      0{index + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-4 border-t border-forest-900/10 px-6 py-6">
            <Link
              to={user ? '/cuenta' : '/login'}
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
              className="btn btn-primary w-full"
            >
              {user ? 'Ir a mi cuenta' : 'Iniciar sesión'}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            <div className="flex items-center justify-between text-[0.72rem] text-forest-800/65">
              <a
                href={`mailto:${site.email}`}
                className="transition hover:text-gold-600"
                tabIndex={menuOpen ? 0 : -1}
              >
                {site.email}
              </a>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 transition hover:text-gold-600"
                tabIndex={menuOpen ? 0 : -1}
              >
                <Instagram className="size-3.5" aria-hidden="true" />
                {site.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
