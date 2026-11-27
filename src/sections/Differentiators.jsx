import { ArrowUpRight, Bug, FlaskConical, Plus, Sprout } from 'lucide-react'
import Reveal from '../components/Reveal'
import soy from '../assets/images/soy.webp'
import cricket from '../assets/images/cricket.webp'
import lab from '../assets/images/lab.webp'
import krixLogo from '../assets/brand/krix-logo.png'

const ingredients = [
  {
    image: soy,
    alt: 'Granos de soya en un tazón blanco',
    icon: Sprout,
    tag: 'Proteína vegetal',
    title: 'Soya',
    text: 'Un ingrediente de origen vegetal que amplía las posibilidades de formulación y aporta versatilidad al desarrollo del producto.',
  },
  {
    image: cricket,
    alt: 'Grillo sobre una hoja verde en primer plano',
    icon: Bug,
    tag: 'Fuente alternativa',
    title: 'Harina de grillo',
    text: 'Una materia prima emergente que exploramos como alternativa proteica dentro de nuevas formulaciones alimentarias.',
  },
  {
    image: lab,
    alt: 'Persona con guantes manipulando muestras en un laboratorio',
    icon: FlaskConical,
    tag: 'Desarrollo',
    title: 'Formulación propia',
    text: 'Combinamos conocimiento técnico y creatividad para integrar ingredientes tradicionales y alternativos en un mismo producto.',
  },
]

export default function Differentiators() {
  return (
    <section id="innovacion" className="section-pad relative overflow-hidden bg-cream-100">
      <div
        className="pointer-events-none absolute top-1/3 left-[-12%] size-[30rem] rounded-full opacity-60 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(33,92,69,0.1) 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div className="container-x relative">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              03 — La diferencia
            </p>
            <h2 className="h2 mt-5 max-w-2xl text-forest-900">
              ¿Qué hace diferente a <span className="italic-gold">K’rix</span>?
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="max-w-lg space-y-4 text-[0.93rem] leading-relaxed text-forest-900/65 lg:ml-auto">
              <p>
                K’rix busca diferenciarse mediante la incorporación de ingredientes alternativos en
                un producto de consumo tradicional.
              </p>
              <p>
                La utilización de soya y el desarrollo de formulaciones con harina de grillo
                representan una oportunidad para explorar nuevas fuentes de proteína y ampliar las
                posibilidades de innovación en la industria alimentaria.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120} className="mt-12">
          <div className="grid items-stretch gap-px overflow-hidden rounded-2xl border border-forest-900/10 bg-forest-900/10 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
            <div className="flex items-center gap-4 bg-cream-50 px-6 py-6">
              <span className="font-display text-3xl text-gold-500/60">01</span>
              <div>
                <p className="text-[0.6rem] font-bold tracking-[0.16em] text-forest-800/45 uppercase">
                  Lo familiar
                </p>
                <p className="mt-1 font-display text-xl text-forest-900">La milanesa</p>
              </div>
            </div>
            <div className="hidden items-center justify-center bg-cream-50 px-3 md:flex">
              <Plus className="size-4 text-gold-600" aria-hidden="true" />
            </div>
            <div className="flex items-center gap-4 bg-cream-50 px-6 py-6">
              <span className="font-display text-3xl text-gold-500/60">02</span>
              <div>
                <p className="text-[0.6rem] font-bold tracking-[0.16em] text-forest-800/45 uppercase">
                  Lo nuevo
                </p>
                <p className="mt-1 font-display text-xl text-forest-900">Soya y grillo</p>
              </div>
            </div>
            <div className="hidden items-center justify-center bg-cream-50 px-3 md:flex">
              <span className="text-lg font-bold text-gold-600">=</span>
            </div>
            <div className="flex items-center justify-center gap-3 bg-forest-900 px-6 py-6">
              <img
                src={krixLogo}
                alt="K’rix"
                width="1100"
                height="691"
                className="h-12 w-auto"
                loading="lazy"
                decoding="async"
              />
              <span className="rounded-full border border-gold-500/35 bg-gold-500/10 px-2.5 py-1 text-[0.55rem] font-bold tracking-[0.12em] text-gold-300 uppercase">
                Innovación
              </span>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {ingredients.map((item, index) => {
            const Icon = item.icon
            return (
              <Reveal key={item.title} delay={index * 90} className="h-full">
                <article className="card-lift group flex h-full flex-col overflow-hidden rounded-2xl border border-forest-900/10 bg-cream-50">
                  <div className="img-zoom relative aspect-[5/3] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.alt}
                      width="900"
                      height="700"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-forest-950/65 via-forest-950/5 to-transparent"
                      aria-hidden="true"
                    />
                    <span className="absolute top-3 left-3 rounded-full border border-cream-50/25 bg-forest-950/35 px-3 py-1 text-[0.56rem] font-bold tracking-[0.12em] text-cream-50 uppercase backdrop-blur-md">
                      {item.tag}
                    </span>
                    <span className="absolute right-3 bottom-3 inline-flex size-10 items-center justify-center rounded-full bg-cream-50 text-forest-800 shadow-lg transition group-hover:bg-gold-500 group-hover:text-forest-950">
                      <Icon className="size-4.5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="h3 text-forest-900">{item.title}</h3>
                    <p className="mt-3 flex-1 text-[0.84rem] leading-relaxed text-forest-900/60">
                      {item.text}
                    </p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={120} className="mt-12">
          <div className="relative overflow-hidden rounded-2xl bg-forest-900 px-7 py-9 sm:px-10 sm:py-11">
            <div
              className="pointer-events-none absolute -top-16 right-0 size-64 rounded-full opacity-25 blur-2xl"
              style={{ background: 'radial-gradient(circle, #d2ae5b 0%, transparent 70%)' }}
              aria-hidden="true"
            />
            <div className="relative grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="eyebrow text-gold-400">
                  <span className="eyebrow-line" aria-hidden="true" />
                  Nuestro concepto
                </p>
                <p className="mt-4 max-w-3xl font-display text-2xl leading-snug text-cream-50 sm:text-[1.8rem]">
                  La familiaridad de la milanesa con el desarrollo de ingredientes emergentes:
                  practicidad, innovación y aprovechamiento de nuevas materias primas.
                </p>
              </div>
              <a href="#produccion" className="btn btn-gold shrink-0">
                Ver producción
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
