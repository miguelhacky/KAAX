import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Info,
  KeyRound,
  Leaf,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react'
import Logo from '../components/Logo'
import { useAuth } from '../context/AuthContext'
import plantWide from '../assets/images/plant-wide.webp'
import { site } from '../data/site'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function Login() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [forgotOpen, setForgotOpen] = useState(false)
  const [forgotEmail, setForgotEmail] = useState('')
  const [forgotError, setForgotError] = useState('')
  const [forgotSent, setForgotSent] = useState(false)
  const emailRef = useRef(null)
  const passwordRef = useRef(null)
  const forgotRef = useRef(null)

  useEffect(() => {
    document.title = "Iniciar sesión — K'áax"
    return () => {
      document.title = "K'áax — Más proteína en cada bocado"
    }
  }, [])

  useEffect(() => {
    if (!forgotOpen) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timer = window.setTimeout(() => forgotRef.current?.focus(), 80)
    const onKey = (event) => {
      if (event.key === 'Escape') setForgotOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
    }
  }, [forgotOpen])

  if (user) return <Navigate to="/cuenta" replace />

  const validate = () => {
    const next = {}
    if (!emailPattern.test(email.trim())) {
      next.email = 'Escribe un correo electrónico válido.'
    }
    if (password.length < 8) {
      next.password = 'La contraseña debe tener al menos 8 caracteres.'
    }
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)
    if (next.email) {
      emailRef.current?.focus()
      return
    }
    if (next.password) {
      passwordRef.current?.focus()
      return
    }
    login({ email: email.trim(), remember })
    navigate('/cuenta', { replace: true })
  }

  const fillDemo = () => {
    setEmail('demo@kaax.mx')
    setPassword('Kaax2026!')
    setRemember(true)
    setErrors({})
    emailRef.current?.focus()
  }

  const openForgot = () => {
    setForgotEmail(email)
    setForgotError('')
    setForgotSent(false)
    setForgotOpen(true)
  }

  const submitForgot = (event) => {
    event.preventDefault()
    if (!emailPattern.test(forgotEmail.trim())) {
      setForgotError('Escribe el correo asociado a tu cuenta.')
      return
    }
    setForgotError('')
    setForgotSent(true)
  }

  return (
    <div className="grain relative min-h-screen overflow-hidden bg-forest-950 text-cream-50">
      <img
        src={plantWide}
        alt=""
        width="2000"
        height="1125"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover opacity-60"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-br from-forest-950 via-forest-950/80 to-forest-900/35"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(194,154,63,0.18),transparent_45%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 flex min-h-screen flex-col">
        <header className="container-x flex h-20 shrink-0 items-center justify-between gap-4 sm:h-24">
          <Link to="/" aria-label="K’áax, volver al inicio" className="transition hover:opacity-85">
            <Logo variant="light" />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-cream-50/20 bg-cream-50/5 px-4 py-2 text-[0.72rem] font-bold text-cream-100/80 backdrop-blur transition hover:border-gold-400/50 hover:text-cream-50"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Volver al inicio
          </Link>
        </header>

        <main className="container-x grid flex-1 items-center gap-12 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-14">
          <section className="hidden lg:block">
            <p className="eyebrow text-gold-400">
              <span className="eyebrow-line" aria-hidden="true" />
              Portal K’áax
            </p>
            <h1 className="h1 mt-6 max-w-xl text-cream-50">
              La próxima generación de <span className="italic text-gold-400">proteína</span>{' '}
              empieza aquí.
            </h1>
            <p className="mt-6 max-w-md text-[0.96rem] leading-relaxed text-cream-100/65">
              Un espacio para conocer el avance de nuestros desarrollos, la propuesta de K’rix y el
              trabajo que estamos construyendo desde Apatzingán, Michoacán.
            </p>

            <ul className="mt-9 space-y-4">
              {[
                { icon: Sparkles, text: 'Conoce el avance de nuestros desarrollos.' },
                { icon: Leaf, text: 'Explora nuestra propuesta de proteína alternativa.' },
                { icon: ShieldCheck, text: 'Accede a un entorno de demostración seguro.' },
              ].map((item) => (
                <li key={item.text} className="flex items-center gap-3">
                  <span className="inline-flex size-9 items-center justify-center rounded-full border border-gold-500/30 bg-gold-500/10 text-gold-300">
                    <item.icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="text-[0.86rem] text-cream-100/70">{item.text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-12 max-w-md rounded-2xl border border-cream-50/12 bg-cream-50/[0.045] p-5 backdrop-blur-md">
              <p className="font-display text-xl leading-snug text-cream-50/90">
                “Más proteína en cada bocado.”
              </p>
              <p className="mt-2 text-[0.62rem] font-bold tracking-[0.18em] text-gold-400/80 uppercase">
                K’áax — Innovación alimentaria
              </p>
            </div>
          </section>

          <section className="mx-auto w-full max-w-md">
            <div className="glass rounded-[1.75rem] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[0.58rem] font-bold tracking-[0.2em] text-gold-300 uppercase">
                  Acceso corporativo
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/30 bg-gold-500/10 px-2.5 py-1 text-[0.52rem] font-bold tracking-[0.14em] text-gold-200 uppercase">
                  <span className="size-1.5 rounded-full bg-gold-300" aria-hidden="true" />
                  Demo
                </span>
              </div>
              <h2 className="mt-4 font-display text-3xl leading-tight text-cream-50">
                Bienvenido de nuevo.
              </h2>
              <p className="mt-2 text-[0.84rem] leading-relaxed text-cream-100/55">
                Inicia sesión para consultar el espacio de K’áax.
              </p>

              <form onSubmit={handleSubmit} className="mt-6" noValidate>
                <div>
                  <label htmlFor="login-email" className="field-label !text-cream-100/65">
                    Correo electrónico
                  </label>
                  <div className="relative">
                    <Mail
                      className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-cream-100/40"
                      aria-hidden="true"
                    />
                    <input
                      ref={emailRef}
                      id="login-email"
                      type="email"
                      autoComplete="email"
                      placeholder="tu@correo.com"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value)
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                      }}
                      className={`field field-dark !pl-10 ${errors.email ? 'is-invalid' : ''}`}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'login-email-error' : undefined}
                      required
                    />
                  </div>
                  {errors.email && (
                    <p id="login-email-error" className="field-error !text-[#f2b4a8]" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="mt-4">
                  <label htmlFor="login-password" className="field-label !text-cream-100/65">
                    Contraseña
                  </label>
                  <div className="relative">
                    <LockKeyhole
                      className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-cream-100/40"
                      aria-hidden="true"
                    />
                    <input
                      ref={passwordRef}
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      placeholder="Tu contraseña"
                      value={password}
                      onChange={(event) => {
                        setPassword(event.target.value)
                        if (errors.password)
                          setErrors((prev) => ({ ...prev, password: undefined }))
                      }}
                      className={`field field-dark !pr-12 !pl-10 ${errors.password ? 'is-invalid' : ''}`}
                      aria-invalid={Boolean(errors.password)}
                      aria-describedby={errors.password ? 'login-password-error' : undefined}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((value) => !value)}
                      className="absolute top-1/2 right-2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-cream-100/50 transition hover:bg-cream-50/10 hover:text-cream-50"
                      aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                      aria-pressed={showPassword}
                    >
                      {showPassword ? (
                        <EyeOff className="size-4" aria-hidden="true" />
                      ) : (
                        <Eye className="size-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p
                      id="login-password-error"
                      className="field-error !text-[#f2b4a8]"
                      role="alert"
                    >
                      {errors.password}
                    </p>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-[0.76rem] text-cream-100/60">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(event) => setRemember(event.target.checked)}
                      className="size-4 rounded border-cream-50/30 accent-gold-500"
                    />
                    Recordar sesión
                  </label>
                  <button
                    type="button"
                    onClick={openForgot}
                    className="text-[0.76rem] font-semibold text-gold-300 transition hover:text-gold-200"
                  >
                    ¿Olvidaste tu contraseña?
                  </button>
                </div>

                <button type="submit" className="btn btn-gold mt-6 w-full">
                  Iniciar sesión
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </form>

              <div className="my-5 flex items-center gap-3">
                <span className="h-px flex-1 bg-cream-50/12" aria-hidden="true" />
                <span className="text-[0.58rem] font-bold tracking-[0.16em] text-cream-100/30 uppercase">
                  o
                </span>
                <span className="h-px flex-1 bg-cream-50/12" aria-hidden="true" />
              </div>

              <button
                type="button"
                onClick={fillDemo}
                className="btn btn-glass w-full !py-3 !text-[0.76rem]"
              >
                <KeyRound className="size-4" aria-hidden="true" />
                Usar credenciales de demostración
              </button>

              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-cream-50/10 bg-forest-950/25 px-3.5 py-3">
                <Info className="mt-0.5 size-4 shrink-0 text-gold-400" aria-hidden="true" />
                <p className="text-[0.68rem] leading-relaxed text-cream-100/50">
                  <span className="font-bold text-cream-100/70">Modo demostración.</span> Cualquier
                  correo válido y una contraseña de 8 caracteres inician una sesión local. No se
                  verifican credenciales reales ni se envía información a un servidor.
                </p>
              </div>

              <p className="mt-5 text-center text-[0.68rem] text-cream-100/35">
                ¿Aún no tienes acceso?{' '}
                <a
                  href={`mailto:${site.email}?subject=Solicitud%20de%20acceso%20a%20K'%C3%A1ax`}
                  className="font-semibold text-gold-300 underline decoration-gold-500/30 underline-offset-4 transition hover:text-gold-200"
                >
                  Contáctanos
                </a>
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between px-2 text-[0.66rem] text-cream-100/35">
              <Link to="/" className="inline-flex items-center gap-1.5 transition hover:text-cream-100/70">
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                Volver al inicio
              </Link>
              <span>Apatzingán, Michoacán</span>
            </div>
          </section>
        </main>

        <footer className="container-x flex shrink-0 items-center justify-between border-t border-cream-50/10 py-5 text-[0.62rem] text-cream-100/30">
          <p>© 2026 K’ÁAX. Todos los derechos reservados.</p>
          <p className="hidden items-center gap-1.5 sm:flex">
            <ShieldCheck className="size-3.5 text-gold-400/60" aria-hidden="true" />
            Entorno de demostración
          </p>
        </footer>
      </div>

      {forgotOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <button
            type="button"
            onClick={() => setForgotOpen(false)}
            className="absolute inset-0 h-full w-full bg-forest-950/70 backdrop-blur-sm"
            aria-label="Cerrar recuperación de contraseña"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="forgot-title"
            className="relative w-full max-w-md overflow-hidden rounded-[1.5rem] border border-cream-50/15 bg-forest-900 p-6 text-cream-50 shadow-2xl sm:p-7"
          >
            <button
              type="button"
              onClick={() => setForgotOpen(false)}
              className="absolute top-4 right-4 inline-flex size-9 items-center justify-center rounded-full border border-cream-50/15 text-cream-100/60 transition hover:bg-cream-50/10 hover:text-cream-50"
              aria-label="Cerrar"
            >
              <X className="size-4" aria-hidden="true" />
            </button>

            {forgotSent ? (
              <div className="py-4 text-center">
                <span className="inline-flex size-14 items-center justify-center rounded-full bg-gold-500/15 text-gold-300">
                  <CheckCircle2 className="size-7" aria-hidden="true" />
                </span>
                <h2 id="forgot-title" className="mt-5 font-display text-2xl">
                  Revisa tu correo.
                </h2>
                <p className="mt-3 text-[0.82rem] leading-relaxed text-cream-100/60">
                  En este entorno de demostración no se envían correos. Para recuperar el acceso,
                  escribe directamente a nuestro equipo.
                </p>
                <a
                  href={`mailto:${site.email}?subject=Recuperaci%C3%B3n%20de%20acceso`}
                  className="btn btn-gold mt-6"
                >
                  Escribir a K’áax
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setForgotOpen(false)}
                  className="mt-4 block w-full text-[0.74rem] font-semibold text-cream-100/50 transition hover:text-cream-100"
                >
                  Volver al inicio de sesión
                </button>
              </div>
            ) : (
              <>
                <span className="inline-flex size-12 items-center justify-center rounded-xl border border-gold-500/30 bg-gold-500/10 text-gold-300">
                  <KeyRound className="size-5" aria-hidden="true" />
                </span>
                <h2 id="forgot-title" className="mt-5 font-display text-2xl">
                  Recuperar acceso.
                </h2>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-cream-100/60">
                  Escribe el correo asociado a tu cuenta. Te mostraremos el canal de contacto
                  directo con el equipo de K’áax.
                </p>
                <form onSubmit={submitForgot} className="mt-5" noValidate>
                  <label htmlFor="forgot-email" className="field-label !text-cream-100/65">
                    Correo electrónico
                  </label>
                  <div className="relative">
                    <Mail
                      className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-cream-100/40"
                      aria-hidden="true"
                    />
                    <input
                      ref={forgotRef}
                      id="forgot-email"
                      type="email"
                      autoComplete="email"
                      placeholder="tu@correo.com"
                      value={forgotEmail}
                      onChange={(event) => {
                        setForgotEmail(event.target.value)
                        if (forgotError) setForgotError('')
                      }}
                      className={`field field-dark !pl-10 ${forgotError ? 'is-invalid' : ''}`}
                      aria-invalid={Boolean(forgotError)}
                      aria-describedby={forgotError ? 'forgot-error' : undefined}
                      required
                    />
                  </div>
                  {forgotError && (
                    <p id="forgot-error" className="field-error !text-[#f2b4a8]" role="alert">
                      {forgotError}
                    </p>
                  )}
                  <button type="submit" className="btn btn-gold mt-5 w-full">
                    Continuar
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </button>
                </form>
                <p className="mt-4 text-center text-[0.66rem] leading-relaxed text-cream-100/35">
                  Este flujo forma parte de la demostración y no envía correos automáticos.
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
