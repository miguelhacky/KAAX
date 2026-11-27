import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock,
  Info,
  Leaf,
  LogOut,
  Mail,
  ShieldCheck,
  UserRound,
} from 'lucide-react'
import Logo from '../components/Logo'
import { useAuth } from '../context/AuthContext'
import { site } from '../data/site'

const quickLinks = [
  { label: 'Producto K’rix', detail: 'Nuestra propuesta insignia', to: '/#krix' },
  { label: 'Innovación', detail: 'Investigación en curso', to: '/#innovacion' },
  { label: 'Producción', detail: 'Planta y flujo', to: '/#produccion' },
  { label: 'Contacto', detail: 'Converse con el equipo', to: '/#contacto' },
]

export default function Account() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [justLoggedOut, setJustLoggedOut] = useState(false)

  useEffect(() => {
    document.title = user ? `Mi cuenta — K’áax` : "Iniciar sesión — K’áax"
    return () => {
      document.title = "K’áax — Más proteína en cada bocado"
    }
  }, [user])

  if (!user) {
    if (justLoggedOut) return null
    return <Navigate to="/login" replace />
  }

  const firstName = user.name.split(' ')[0] || 'amigo K’áax'
  const sessionDate = user.loginAt ? new Date(user.loginAt) : new Date()
  const isValidDate = !Number.isNaN(sessionDate.getTime())
  const sessionLabel = user.remember
    ? 'Persistente en este dispositivo'
    : 'Solo esta sesión'

  const handleLogout = () => {
    setJustLoggedOut(true)
    logout()
    navigate('/', { replace: true })
  }

  return (
    <div className="grain relative min-h-screen overflow-x-hidden bg-cream-100 text-ink">
      <div className="hero-lines pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-48 left-1/2 size-[36rem] -translate-x-1/2 rounded-full opacity-[0.16] blur-3xl"
        style={{ background: 'radial-gradient(circle, #c29a3f 0%, transparent 68%)' }}
        aria-hidden="true"
      />

      <header className="relative container-x flex h-20 items-center justify-between gap-4 sm:h-24">
        <Link to="/" aria-label="K’áax, volver al inicio" className="transition hover:opacity-85">
          <Logo />
        </Link>
        <Link
          to="/"
          className="btn btn-primary !px-5 !py-2.5 !text-[0.78rem]"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Volver al sitio
        </Link>
      </header>

      <main className="relative container-x py-14 lg:py-20">
        <div className="max-w-2xl">
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            Portal K’áax
          </p>
          <h1 className="h2 mt-6">
            Hola, <span className="italic-gold">{firstName}</span>.
          </h1>
          <p className="lead mt-5">
            Este es el espacio de demostración de K’áax. Consulta el avance de K’rix, la
            propuesta de proteína alternativa y el trabajo en nuestra planta.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.15fr_0.85fr lg:gap-10">
          <section className="card card-lift p-7 sm:p-8" aria-labelledby="session-title">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-forest-900 text-cream-50">
                <UserRound className="size-6" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[0.58rem] font-bold tracking-[0.2em] text-gold-600 uppercase">
                  Acceso corporativo
                </p>
                <h2 id="session-title" className="h3 mt-1">
                  Sesión de demostración
                </h2>
              </div>
            </div>

            <div className="mt-7 space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-forest-900/8 bg-cream-100 px-4 py-3.5">
                <Mail className="mt-0.5 size-4 shrink-0 text-forest-600" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[0.62rem] font-bold tracking-[0.16em] text-ink/45 uppercase">
                    Correo
                  </p>
                  <p className="truncate text-sm font-semibold text-ink">{user.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-forest-900/8 bg-cream-100 px-4 py-3.5">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-forest-600" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[0.62rem] font-bold tracking-[0.16em] text-ink/45 uppercase">
                    Estado
                  </p>
                  <p className="text-sm font-semibold text-ink">
                    Acceso local activo · Demo
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-forest-900/8 bg-cream-100 px-4 py-3.5">
                <Clock className="mt-0.5 size-4 shrink-0 text-forest-600" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[0.62rem] font-bold tracking-[0.16em] text-ink/45 uppercase">
                    Inicio de sesión
                  </p>
                  <p className="text-sm font-semibold text-ink">
                    {isValidDate
                      ? sessionDate.toLocaleDateString('es-MX', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })
                      : 'Hoy'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-forest-900/8 bg-cream-100 px-4 py-3.5">
                <CalendarDays className="mt-0.5 size-4 shrink-0 text-forest-600" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[0.62rem] font-bold tracking-[0.16em] text-ink/45 uppercase">
                    Modalidad
                  </p>
                  <p className="text-sm font-semibold text-ink">{sessionLabel}</p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={handleLogout} className="btn btn-primary !px-6 !py-3">
                <LogOut className="size-4" aria-hidden="true" />
                Cerrar sesión
              </button>
              <Link to="/" className="btn btn-outline !px-6 !py-3">
                <ArrowLeft className="size-4" aria-hidden="true" />
                Volver al sitio
              </Link>
            </div>
          </section>

          <div className="space-y-8">
            <section className="card p-7 sm:p-8" aria-labelledby="demo-title">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-11 items-center justify-center rounded-2xl border border-gold-500/30 bg-gold-500/10 text-gold-600">
                  <ShieldCheck className="size-5" aria-hidden="true" />
                </span>
                <h2 id="demo-title" className="h3">
                  Sesión de demostración
                </h2>
              </div>
              <p className="mt-4 text-[0.84rem] leading-relaxed text-ink/70">
                Este acceso está en modo demostración y no simula credenciales reales de
                K’áax. El correo y la contraseña solo se usan para abrir un contexto local y se
                guardan en este navegador.
              </p>
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-forest-900/8 bg-cream-100 px-3.5 py-3">
                <Info className="mt-0.5 size-4 shrink-0 text-forest-600" aria-hidden="true" />
                <p className="text-[0.68rem] leading-relaxed text-ink/60">
                  Para un entorno con acceso real, solicita tus credenciales con el equipo de
                  K’áax desde el inicio de sesión.
                </p>
              </div>
              <a href={`mailto:${site.email}?subject=Solicitud%20de%20acceso%20a%20K'%C3%A1ax`} className="btn btn-outline mt-5 w-full !px-6 !py-3">
                <Mail className="size-4" aria-hidden="true" />
                Solicitar acceso
              </a>
            </section>

            <section className="card p-7 sm:p-8" aria-labelledby="explore-title">
              <h2 id="explore-title" className="h3">
                Explora la web
              </h2>
              <ul className="mt-6 divide-y divide-forest-900/8">
                {quickLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="group flex items-center justify-between gap-4 py-4 transition hover:text-gold-700"
                    >
                      <span>
                        <span className="block text-sm font-bold text-ink">{link.label}</span>
                        <span className="mt-0.5 block text-[0.72rem] text-ink/55">{link.detail}</span>
                      </span>
                      <ArrowUpRight
                        className="size-4 shrink-0 text-forest-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </main>

      <footer className="relative container-x border-t border-forest-900/10 py-8">
        <p className="text-[0.68rem] text-ink/50">
          © 2026 K’ÁAX. Todos los derechos reservados.
        </p>
        <p className="mt-1.5 flex items-center gap-1.5 text-[0.64rem] text-ink/40">
          <Leaf className="size-3 text-forest-500" aria-hidden="true" />
          Desarrollo en Apatzingán, Michoacán
        </p>
      </footer>
    </div>
  )
}
