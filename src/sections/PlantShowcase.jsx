import {
  ArrowUpRight,
  Check,
  Factory,
  FlaskConical,
  Leaf,
  Package,
  Recycle,
  Sprout,
  Truck,
} from 'lucide-react'
import Reveal from '../components/Reveal'
import plantWide from '../assets/images/plant-wide.webp'
import plant from '../assets/images/plant.webp'

const processStages = [
  {
    icon: Sprout,
    step: '01',
    title: 'Recepción de materias primas',
    text: 'Selección y revisión de los ingredientes utilizados.',
  },
  {
    icon: FlaskConical,
    step: '02',
    title: 'Preparación',
    text: 'Acondicionamiento de los ingredientes y preparación de la mezcla.',
  },
  {
    icon: Factory,
    step: '03',
    title: 'Procesamiento',
    text: 'Elaboración y conformación de las milanesas.',
  },
  {
    icon: Package,
    step: '04',
    title: 'Empanizado',
    text: 'Incorporación de la cobertura correspondiente.',
  },
  {
    icon: Truck,
    step: '05',
    title: 'Envasado',
    text: 'Preparación del producto para su presentación comercial.',
  },
  {
    icon: Leaf,
    step: '06',
    title: 'Almacenamiento',
    text: 'Conservación del producto bajo las condiciones adecuadas.',
  },
]

export default function PlantShowcase() {
  return (
    <section id="planta" className="section-pad relative overflow-hidden bg-cream-50">
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-px w-[70%] -translate-x-1/2"
        style={{ background: 'linear-gradient(to right, transparent, rgba(194,154,63,0.45), transparent)' }}
        aria-hidden="true"
      />
      <div className="container-x relative">
        <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <Reveal direction="left" className="relative mx-auto w-full max-w-lg">
            <div className="img-zoom relative aspect-[3/4] overflow-hidden rounded-[2rem] shadow-soft">
              <img
                src={plantWide}
                srcSet={`${plant} 1800w, ${plantWide} 2000w`}
                sizes="(min-width: 1024px) 40vw, 88vw"
                alt="Diseño de la planta de producción alimentaria de K’áax"
                width="2000"
                height="1125"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full border border-cream-50/30 bg-forest-950/35 px-3.5 py-2 text-[0.6rem] font-bold tracking-[0.16em] text-cream-50 uppercase backdrop-blur-md">
                <Leaf className="size-3.5 text-gold-300" aria-hidden="true" />
                Planta proyectada
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="eyebrow">
                <span className="eyebrow-line" aria-hidden="true" />
                Planta K’áax
              </p>
              <h2 className="h2 mt-5 text-forest-900">
                Nuestra planta: <span className="italic-gold">tecnología e innovación</span> alimentaria.
              </h2>
            </Reveal>

            <Reveal delay={120}>
              <p className="mt-6 text-[0.95rem] leading-relaxed text-forest-900/70">
                En K’áax proyectamos una planta de producción diseñada para la elaboración
                industrial de milanesas, considerando espacios adecuados para cada etapa del
                proceso productivo.
              </p>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-forest-900/70">
                Nuestra infraestructura contempla áreas destinadas a la recepción de materias
                primas, preparación de ingredientes, procesamiento, empanizado, almacenamiento y
                envasado del producto terminado.
              </p>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-forest-900/70">
                Buscamos establecer un sistema de producción organizado, eficiente y orientado al
                cumplimiento de condiciones de higiene, limpieza e inocuidad alimentaria.
              </p>
              <p className="mt-4 inline-flex items-start gap-2 text-[0.78rem] font-medium text-forest-800/55">
                <Check className="mt-0.5 size-4 shrink-0 text-forest-600" aria-hidden="true" />
                Presentación como diseño y proceso proyectado. No implica operación comercial activa.
              </p>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-10">
                <p className="eyebrow">
                  <span className="eyebrow-line" aria-hidden="true" />
                  Nuestro proceso de producción
                </p>
                <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {processStages.map((stage) => (
                    <li
                      key={stage.step}
                      className="card group p-5 transition hover:border-gold-500/40"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex size-10 items-center justify-center rounded-xl bg-forest-900 text-gold-300">
                          <stage.icon className="size-4" aria-hidden="true" />
                        </span>
                        <span className="font-display text-2xl text-forest-900/15 transition group-hover:text-gold-500/60">
                          {stage.step}
                        </span>
                      </div>
                      <h3 className="mt-4 text-[0.95rem] font-bold text-forest-900">{stage.title}</h3>
                      <p className="mt-2 text-[0.8rem] leading-relaxed text-forest-900/60">{stage.text}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
