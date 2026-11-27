import { ArrowUpRight, Check, MapPin, Navigation } from 'lucide-react'
import Reveal from '../components/Reveal'
import apatzingan from '../assets/images/apatzingan.webp'
import { site } from '../data/site'

const reasons = [
  'Disponibilidad de infraestructura y servicios para la operación.',
  'Acceso logístico para el abastecimiento y la distribución del producto.',
  'Zona seleccionada a partir del análisis y evaluación de alternativas.',
]

export default function Location() {
  return (
    <section id="ubicacion" className="grain relative overflow-hidden bg-forest-950 text-cream-50">
      <div
        className="pointer-events-none absolute top-[-10%] left-[-8%] size-[32rem] rounded-full opacity-[0.14] blur-3xl"
        style={{ background: 'radial-gradient(circle, #d2ae5b 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div className="container-x section-pad relative">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <Reveal direction="left">
            <p className="eyebrow text-gold-400">
              <span className="eyebrow-line" aria-hidden="true" />
              07 — Ubicación
            </p>
            <h2 className="h2 mt-5">
              Nuestra <span className="italic text-gold-400">ubicación</span>.
            </h2>
            <p className="mt-6 text-[0.94rem] leading-relaxed text-cream-100/65">
              Nuestra planta está proyectada para establecerse en Apatzingán, Michoacán, en una zona
              seleccionada a partir del análisis y evaluación de diferentes alternativas de
              localización.
            </p>
            <p className="mt-4 text-[0.94rem] leading-relaxed text-cream-100/65">
              La ubicación elegida busca favorecer las condiciones de operación de la empresa, la
              disponibilidad de infraestructura, el acceso a servicios y la logística relacionada
              con el abastecimiento de materias primas y la distribución del producto terminado.
            </p>

            <ul className="mt-8 space-y-3.5">
              {reasons.map((reason) => (
                <li key={reason} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-gold-500/15 text-gold-300">
                    <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span className="text-[0.85rem] leading-relaxed text-cream-100/60">{reason}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-4 rounded-2xl border border-cream-50/12 bg-cream-50/[0.04] p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-gold-500 text-forest-950">
                  <MapPin className="size-4.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[0.58rem] font-bold tracking-[0.16em] text-gold-400 uppercase">
                    Ubicación proyectada
                  </p>
                  <p className="mt-1 text-sm font-bold text-cream-50">{site.addressLine}</p>
                </div>
              </div>
              <a
                href={site.mapLink}
                target="_blank"
                rel="noreferrer"
                className="link-arrow shrink-0 !text-gold-300 hover:!text-gold-200"
              >
                Abrir mapa
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal direction="right" delay={100} className="relative">
            <div className="map-frame relative overflow-hidden rounded-[1.75rem] border border-cream-50/15 bg-forest-900 shadow-2xl">
              <iframe
                title="Mapa de Apatzingán, Michoacán, México"
                src={site.mapUrl}
                className="aspect-[4/3] w-full sm:aspect-[5/4]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-forest-950/10" aria-hidden="true" />
              <div className="absolute top-4 left-4 max-w-[15rem] rounded-xl border border-forest-900/10 bg-cream-50/95 p-3.5 shadow-lg backdrop-blur">
                <div className="flex items-start gap-2.5">
                  <span className="relative mt-1 flex size-2.5 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-500 opacity-60" />
                    <span className="relative inline-flex size-2.5 rounded-full bg-gold-600" />
                  </span>
                  <div>
                    <p className="text-[0.55rem] font-bold tracking-[0.14em] text-forest-800/45 uppercase">
                      Michoacán, México
                    </p>
                    <p className="mt-0.5 text-[0.8rem] leading-snug font-bold text-forest-900">
                      Apatzingán de la Constitución
                    </p>
                  </div>
                </div>
              </div>
              <a
                href={site.mapLink}
                target="_blank"
                rel="noreferrer"
                className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-forest-900/90 px-3.5 py-2 text-[0.65rem] font-bold text-cream-50 shadow-lg backdrop-blur transition hover:bg-forest-800"
              >
                <Navigation className="size-3.5 text-gold-300" aria-hidden="true" />
                Ver mapa ampliado
              </a>
            </div>

            <div className="mt-4 flex items-center gap-4 rounded-2xl border border-cream-50/10 bg-cream-50/[0.04] p-3">
              <img
                src={apatzingan}
                alt="Paisaje del valle de Apatzingán, Michoacán"
                width="1200"
                height="800"
                loading="lazy"
                decoding="async"
                className="size-20 rounded-xl object-cover"
              />
              <div>
                <p className="text-[0.58rem] font-bold tracking-[0.14em] text-gold-400 uppercase">
                  Entorno
                </p>
                <p className="mt-1 text-[0.8rem] leading-snug text-cream-100/70">
                  Apatzingán, tierra de producción agrícola y conexión logística en el corazón de
                  Michoacán.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
