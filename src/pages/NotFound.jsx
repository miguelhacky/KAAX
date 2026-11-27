import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react'
import Logo from '../components/Logo'
import { site } from '../data/site'

export default function NotFound() {
  useEffect(() => {
    document.title = 'Página no encontrada — K’áax'
    return () => {
      document.title = "K’áax — Más proteína en cada bocado"
    }
  }, [])

  return (
    <div className="grain relative min-h-screen overflow-hidden bg-cream-100 text-ink">
      <div className="hero-lines pointer-events-none absolute inset-0" aria-hidden="true" />

      <header className="container-x flex h-20 items-center justify-between gap-4 sm:h-24">
        <Link to="/" aria-label="K’áax, volver al inicio" className="transition hover:opacity-85">
          <Logo />
        </Link>
        <Link to="/" className="btn btn-primary !px-5 !py-2.5 !text-[0.78rem]">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Inicio
        </Link>
      </header>

      <main className="relative container-x flex min-h-[calc(100vh-20rem)] flex-col items-center justify-center py-16 text-center">
        <p className="eyebrow">
          <span className="eyebrow-line" aria-hidden="true" />
          Error 404
        </p>
        <p className="mt-8 font-display text-[7rem] leading-none tracking-[-0.04em] text-forest-900 sm:text-[9rem]">
          404
        </p>
        <h1 className="h2 mt-6 max-w-xl">Esta ruta no existe.</h1>
        <p className="lead mt-5 max-w-lg">
          La página que buscas no forma parte del sitio de K’áax. Si crees que debe estar
          aquí, revisa la dirección o regresa al inicio para conocer la propuesta de K’rix.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Link to="/" className="btn btn-primary">
            <Compass className="size-4" aria-hidden="true" />
            Ir al inicio
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link to="/login" className="btn btn-outline">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Iniciar sesión
          </Link>
        </div>
      </main>

      <footer className="container-x border-t border-forest-900/10 py-8">
        <p className="text-[0.68rem] text-ink/50">
          © 2026 K’ÁAX. Todos los derechos reservados.
        </p>
        <p className="mt-1.5 text-[0.64rem] text-ink/40">{site.location}</p>
      </footer>
    </div>
  )
}
