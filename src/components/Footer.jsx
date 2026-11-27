import { ArrowUpRight, Leaf, Mail, MapPin } from 'lucide-react'
import Logo from './Logo'
import Instagram from './Instagram'
import { navLinks, site } from '../data/site'

const productLinks = [
  { label: 'K’rix', href: '#krix' },
  { label: 'Producción', href: '#produccion' },
  { label: 'Innovación', href: '#innovacion' },
  { label: 'Ubicación', href: '#ubicacion' },
]

export default function Footer() {
  return (
    <footer className="grain relative overflow-hidden bg-forest-950 text-cream-100">
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] size-[34rem] rounded-full opacity-[0.13] blur-3xl"
        style={{ background: 'radial-gradient(circle, #d2ae5b 0%, transparent 68%)' }}
        aria-hidden="true"
      />
      <div className="container-x relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.7fr_0.7fr_1fr] lg:gap-10">
          <div>
            <Logo variant="light" />
            <p className="mt-6 max-w-xs font-display text-2xl leading-tight text-cream-50/95">
              Más proteína en cada bocado.
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream-100/55">
              Desarrollo de productos alimenticios innovadores que combinan ingredientes
              convencionales con nuevas fuentes de proteína.
            </p>
            <div className="mt-7 flex items-center gap-3">
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram de K’áax"
                className="inline-flex size-10 items-center justify-center rounded-full border border-cream-50/20 text-cream-100/80 transition hover:border-gold-400 hover:bg-gold-500 hover:text-forest-950"
              >
                <Instagram className="size-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${site.email}`}
                aria-label="Enviar correo a K’áax"
                className="inline-flex size-10 items-center justify-center rounded-full border border-cream-50/20 text-cream-100/80 transition hover:border-gold-400 hover:bg-gold-500 hover:text-forest-950"
              >
                <Mail className="size-4" aria-hidden="true" />
              </a>
              <a
                href={site.mapLink}
                target="_blank"
                rel="noreferrer"
                aria-label="Ver ubicación de K’áax en el mapa"
                className="inline-flex size-10 items-center justify-center rounded-full border border-cream-50/20 text-cream-100/80 transition hover:border-gold-400 hover:bg-gold-500 hover:text-forest-950"
              >
                <MapPin className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-[0.68rem] font-bold tracking-[0.2em] text-gold-400 uppercase">
              Navegación
            </h2>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-cream-100/60 transition hover:text-cream-50"
                  >
                    {link.label}
                    <ArrowUpRight className="size-3 opacity-0 transition group-hover:opacity-60" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[0.68rem] font-bold tracking-[0.2em] text-gold-400 uppercase">
              K’áax
            </h2>
            <ul className="mt-5 space-y-3">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-cream-100/60 transition hover:text-cream-50"
                  >
                    {link.label}
                    <ArrowUpRight className="size-3 opacity-0 transition group-hover:opacity-60" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[0.68rem] font-bold tracking-[0.2em] text-gold-400 uppercase">
              Contacto
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-cream-100/60">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-start gap-2.5 transition hover:text-cream-50"
                >
                  <Mail className="mt-0.5 size-4 shrink-0 text-gold-400/80" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-start gap-2.5 transition hover:text-cream-50"
                >
                  <Instagram className="mt-0.5 size-4 shrink-0 text-gold-400/80" aria-hidden="true" />
                  {site.instagramHandle}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold-400/80" aria-hidden="true" />
                <span>{site.location}</span>
              </li>
            </ul>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold-500/25 bg-gold-500/8 px-3.5 py-2 text-[0.66rem] font-bold tracking-[0.12em] text-gold-300 uppercase">
              <Leaf className="size-3.5" aria-hidden="true" />
              Innovación alimentaria
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-cream-50/10 pt-6 text-[0.7rem] text-cream-100/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 K’ÁAX. Todos los derechos reservados.</p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>Imágenes ilustrativas.</span>
            <a
              href="https://www.pexels.com"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-cream-100/70"
            >
              Fotografías: Pexels
            </a>
            <a
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-cream-100/70"
            >
              Mapa: OpenStreetMap
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
