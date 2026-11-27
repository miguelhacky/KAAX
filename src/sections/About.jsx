import { ArrowUpRight, Check, MapPin, Sprout } from 'lucide-react'
import Reveal from '../components/Reveal'
import plant from '../assets/images/plant.webp'
import plantSm from '../assets/images/plant-sm.webp'

const pillars = [
  'Innovación, calidad y funcionalidad en cada desarrollo.',
  'Materias primas tradicionales combinadas con ingredientes alternativos.',
  'Procesos pensados para alimentos prácticos y competitivos.',
]

export default function About() {
  return (
    <section id="nosotros" className="section-pad relative overflow-hidden bg-cream-50">
      <div
        className="pointer-events-none absolute top-24 right-[-10%] size-[28rem] rounded-full opacity-60 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(194,154,63,0.12) 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div className="container-x relative">
        <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <Reveal direction="left">
            <p className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              01 — Quiénes somos
            </p>
            <h2 className="h2 mt-5 text-forest-900">
              Una nueva forma de pensar la <span className="italic-gold">proteína</span>.
            </h2>
            <div className="mt-7 space-y-4 text-[0.96rem] leading-relaxed text-forest-900/70">
              <p>
                K’áax es una empresa dedicada al desarrollo y elaboración de productos
                alimenticios innovadores, enfocada en combinar materias primas tradicionales con
                ingredientes alternativos que contribuyan a diversificar las fuentes de proteína
                en la alimentación.
              </p>
              <p>
                Nuestra propuesta surge de la búsqueda de nuevas alternativas dentro de la
                industria alimentaria, integrando innovación, calidad, funcionalidad y procesos de
                producción diseñados para ofrecer alimentos prácticos y competitivos.
              </p>
              <p>
                A través de nuestro producto K’rix, buscamos transformar una preparación
                tradicional en una propuesta diferente, incorporando ingredientes con potencial
                nutricional y nuevas posibilidades para el desarrollo de alimentos.
              </p>
            </div>

            <ul className="mt-8 space-y-3">
              {pillars.map((pillar) => (
                <li key={pillar} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-forest-700/10 text-forest-700">
                    <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span className="text-[0.87rem] leading-relaxed font-medium text-forest-900/75">
                    {pillar}
                  </span>
                </li>
              ))}
            </ul>

            <a href="#produccion" className="link-arrow mt-9">
              Conoce nuestra visión de producción
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </Reveal>

          <Reveal direction="right" delay={120} className="relative">
            <div
              className="absolute -top-4 -left-4 h-full w-full rounded-[2rem] border border-gold-500/30"
              aria-hidden="true"
            />
            <div className="img-zoom relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-soft sm:aspect-[5/5.5]">
              <img
                src={plant}
                srcSet={`${plantSm} 900w, ${plant} 1800w`}
                sizes="(min-width: 1024px) 48vw, 92vw"
                alt="Interior de una planta de producción alimentaria moderna con líneas de proceso"
                width="1800"
                height="1200"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-forest-950/55 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full border border-cream-50/30 bg-forest-950/35 px-3.5 py-2 text-[0.6rem] font-bold tracking-[0.16em] text-cream-50 uppercase backdrop-blur-md">
                <Sprout className="size-3.5 text-gold-300" aria-hidden="true" />
                Imagen ilustrativa
              </div>
            </div>

            <div className="absolute right-4 -bottom-7 left-4 rounded-2xl border border-forest-900/10 bg-cream-50 p-5 shadow-[0_30px_60px_-30px_rgba(6,24,18,0.5)] sm:right-8 sm:left-auto sm:w-[19rem]">
              <div className="flex items-start gap-3">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-forest-900 text-gold-300">
                  <MapPin className="size-4.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[0.6rem] font-bold tracking-[0.16em] text-forest-800/45 uppercase">
                    Nuestra planta
                  </p>
                  <p className="mt-1 text-sm font-bold text-forest-900">Apatzingán, Michoacán</p>
                  <p className="mt-1 text-[0.72rem] leading-snug text-forest-800/55">
                    Instalaciones proyectadas para la producción industrial de milanesas.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
