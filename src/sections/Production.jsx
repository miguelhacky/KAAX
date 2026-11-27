import {
  ArrowUpRight,
  BadgeCheck,
  Cog,
  MapPin,
  PackageCheck,
  Truck,
  Warehouse,
} from 'lucide-react'
import Reveal from '../components/Reveal'
import plant from '../assets/images/plant.webp'
import plantSm from '../assets/images/plant-sm.webp'
import forklift from '../assets/images/forklift.webp'
import conveyor from '../assets/images/conveyor.webp'
import warehouse from '../assets/images/warehouse.webp'
import bottling from '../assets/images/bottling.webp'
import finished from '../assets/images/product-hero-detail.webp'
import { plantAreas, processSteps } from '../data/site'

const images = {
  reception: forklift,
  processing: conveyor,
  storage: warehouse,
  packaging: bottling,
  finished,
}

const areaIcons = {
  reception: Truck,
  processing: Cog,
  storage: Warehouse,
  packaging: PackageCheck,
  finished: BadgeCheck,
}

const stepIcons = [Truck, Cog, Warehouse, PackageCheck, BadgeCheck]

export default function Production() {
  return (
    <section id="produccion" className="section-pad relative overflow-hidden bg-cream-50">
      <div
        className="pointer-events-none absolute top-40 right-[-10%] size-[32rem] rounded-full opacity-50 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(194,154,63,0.13) 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div className="container-x relative">
        <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              06 — Producción
            </p>
            <h2 className="h2 mt-5 max-w-2xl text-forest-900">
              Instalaciones diseñadas para la <span className="italic-gold">producción</span>{' '}
              alimentaria.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="max-w-lg space-y-4 text-[0.92rem] leading-relaxed text-forest-900/65 lg:ml-auto">
              <p>
                K’áax contempla la instalación de una planta procesadora destinada a la elaboración
                industrial de milanesas, con una distribución de áreas orientada a facilitar el flujo
                de materias primas, las operaciones de procesamiento, el almacenamiento y el envasado
                del producto terminado.
              </p>
              <p>
                La infraestructura está proyectada para favorecer un flujo de producción ordenado,
                la separación de operaciones y el cumplimiento de condiciones adecuadas de higiene,
                limpieza e inocuidad alimentaria.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={80} className="mt-12">
          <div className="img-zoom group relative overflow-hidden rounded-[1.75rem] border border-forest-900/10">
            <img
              src={plant}
              srcSet={`${plantSm} 900w, ${plant} 1800w`}
              sizes="(min-width: 1024px) 1200px, 92vw"
              alt="Planta de producción alimentaria moderna con equipos de proceso y superficies de acero inoxidable"
              width="1800"
              height="1200"
              loading="lazy"
              decoding="async"
              className="aspect-[16/9] w-full object-cover sm:aspect-[21/9]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/15 to-forest-950/10"
              aria-hidden="true"
            />
            <div className="absolute top-5 left-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-cream-50/25 bg-forest-950/35 px-3.5 py-2 text-[0.6rem] font-bold tracking-[0.14em] text-cream-50 uppercase backdrop-blur-md">
                <MapPin className="size-3.5 text-gold-300" aria-hidden="true" />
                Apatzingán, Michoacán
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-gold-500/15 px-3.5 py-2 text-[0.6rem] font-bold tracking-[0.14em] text-gold-200 uppercase backdrop-blur-md">
                Planta proyectada
              </span>
            </div>
            <div className="absolute right-5 bottom-5 left-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-md">
                <p className="text-[0.58rem] font-bold tracking-[0.18em] text-cream-100/60 uppercase">
                  Visión industrial
                </p>
                <p className="mt-1.5 font-display text-xl leading-snug text-cream-50 sm:text-2xl">
                  Flujo ordenado, operaciones separadas y estándares de inocuidad.
                </p>
              </div>
              <span className="w-fit rounded-full border border-cream-50/20 bg-cream-50/10 px-3 py-1.5 text-[0.58rem] font-semibold text-cream-100/70 backdrop-blur-md">
                Imagen ilustrativa
              </span>
            </div>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {plantAreas.map((area, index) => {
            const Icon = areaIcons[area.key]
            const span =
              index === 0
                ? 'lg:col-span-7'
                : index === 1
                  ? 'lg:col-span-5'
                  : 'lg:col-span-4'
            return (
              <Reveal key={area.key} delay={index * 70} className={span}>
                <article className="card-lift group relative h-full overflow-hidden rounded-2xl border border-forest-900/10 bg-forest-900">
                  <div className="img-zoom relative aspect-[16/10] overflow-hidden">
                    <img
                      src={images[area.key]}
                      alt={`Imagen ilustrativa: ${area.title.toLowerCase()}`}
                      width="800"
                      height="600"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-forest-950/92 via-forest-950/35 to-forest-950/5"
                      aria-hidden="true"
                    />
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="inline-flex size-8 items-center justify-center rounded-full border border-cream-50/25 bg-forest-950/35 text-[0.6rem] font-bold text-cream-50 backdrop-blur-md">
                        {area.number}
                      </span>
                      <span className="inline-flex size-8 items-center justify-center rounded-full border border-gold-400/30 bg-gold-500/15 text-gold-200 backdrop-blur-md">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="absolute right-4 bottom-4 left-4">
                      <h3 className="font-display text-xl leading-tight text-cream-50">
                        {area.title}
                      </h3>
                      <p className="mt-1.5 max-w-md text-[0.76rem] leading-relaxed text-cream-100/65">
                        {area.text}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={100} className="mt-12">
          <div className="rounded-2xl border border-forest-900/10 bg-cream-100 p-6 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-[0.6rem] font-bold tracking-[0.18em] text-gold-600 uppercase">
                  Flujo de producción
                </p>
                <p className="mt-1 font-display text-xl text-forest-900">
                  De la materia prima al producto terminado.
                </p>
              </div>
              <a href="#ubicacion" className="link-arrow shrink-0">
                Conoce la ubicación
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>

            <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
              {processSteps.map((step, index) => {
                const Icon = stepIcons[index]
                return (
                  <li key={step} className="relative flex items-center gap-3 lg:block">
                    {index < processSteps.length - 1 && (
                      <span
                        className="absolute top-5 left-5 hidden h-px w-[calc(100%-1.25rem)] bg-forest-900/15 lg:block"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10 inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-forest-900/12 bg-cream-50 text-forest-700">
                      <Icon className="size-4.5" aria-hidden="true" />
                    </span>
                    <div className="lg:mt-3 lg:pr-4">
                      <p className="text-[0.58rem] font-bold tracking-[0.14em] text-forest-900/35 uppercase">
                        Paso 0{index + 1}
                      </p>
                      <p className="mt-0.5 text-[0.82rem] font-semibold text-forest-900/80">{step}</p>
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>
        </Reveal>

        <p className="mt-5 text-center text-[0.68rem] text-forest-900/40">
          Las imágenes de esta sección son ilustrativas y representan áreas típicas de una planta
          procesadora de alimentos.
        </p>
      </div>
    </section>
  )
}
