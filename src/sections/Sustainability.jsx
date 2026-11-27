import { FlaskConical, Leaf, Recycle, Sprout } from 'lucide-react'
import Reveal from '../components/Reveal'
import soyField from '../assets/images/soy-field.webp'
import { sustainabilityPoints } from '../data/site'

const icons = {
  sprout: Sprout,
  flask: FlaskConical,
  recycle: Recycle,
}

export default function Sustainability() {
  return (
    <section className="section-pad relative overflow-hidden bg-cream-100">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          <Reveal direction="left" className="relative order-2 lg:order-1">
            <div className="img-zoom relative overflow-hidden rounded-[1.75rem] border border-forest-900/10">
              <img
                src={soyField}
                alt="Granos de soya cosechados, fuente de proteína vegetal"
                width="1000"
                height="750"
                loading="lazy"
                decoding="async"
                className="aspect-[5/4] w-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-forest-950/60 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full border border-cream-50/30 bg-forest-950/35 px-3.5 py-2 text-[0.6rem] font-bold tracking-[0.14em] text-cream-50 uppercase backdrop-blur-md">
                <Leaf className="size-3.5 text-gold-300" aria-hidden="true" />
                Materias primas
              </div>
              <div className="absolute right-5 bottom-5 left-5">
                <p className="font-display text-2xl leading-snug text-cream-50">
                  Diversificar hoy para alimentar mejor mañana.
                </p>
              </div>
            </div>

            <div className="absolute -right-3 -bottom-6 hidden rounded-2xl border border-forest-900/10 bg-cream-50 px-5 py-4 shadow-xl sm:block">
              <p className="text-[0.56rem] font-bold tracking-[0.16em] text-gold-600 uppercase">
                Enfoque
              </p>
              <p className="mt-1 font-display text-lg text-forest-900">Innovación responsable</p>
            </div>
          </Reveal>

          <Reveal direction="right" delay={100} className="order-1 lg:order-2">
            <p className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              08 — Sostenibilidad
            </p>
            <h2 className="h2 mt-5 max-w-xl text-forest-900">
              Alimentación e innovación para el <span className="italic-gold">futuro</span>.
            </h2>
            <div className="mt-6 space-y-4 text-[0.93rem] leading-relaxed text-forest-900/65">
              <p>
                En K’áax creemos que la innovación alimentaria implica explorar nuevas posibilidades
                en el desarrollo de productos y en el aprovechamiento de materias primas.
              </p>
              <p>
                La incorporación de ingredientes alternativos, como las proteínas provenientes de
                fuentes vegetales y de insectos, representa una oportunidad para diversificar las
                formulaciones y contribuir a la investigación de nuevas alternativas dentro de la
                industria alimentaria.
              </p>
              <p>
                Buscamos desarrollar propuestas que integren innovación, funcionalidad y
                responsabilidad en el aprovechamiento de los recursos.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              {sustainabilityPoints.map((point) => {
                const Icon = icons[point.icon]
                return (
                  <div
                    key={point.title}
                    className="group flex items-start gap-4 rounded-xl border border-forest-900/10 bg-cream-50 p-4 transition duration-300 hover:border-gold-500/35"
                  >
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-forest-900/5 text-forest-700 transition group-hover:bg-forest-900 group-hover:text-gold-300">
                      <Icon className="size-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-[0.84rem] font-bold text-forest-900">{point.title}</h3>
                      <p className="mt-1 text-[0.78rem] leading-relaxed text-forest-900/55">
                        {point.text}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
