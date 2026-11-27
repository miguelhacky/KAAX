import { useState } from 'react'
import {
  ArrowUpRight,
  Bug,
  Drumstick,
  Factory,
  Info,
  Package,
  Sprout,
  Utensils,
} from 'lucide-react'
import Reveal from '../components/Reveal'
import krixLogo from '../assets/brand/krix-logo.png'
import badge from '../assets/brand/kaax-badge.png'
import productTop from '../assets/images/product-top.webp'
import productCross from '../assets/images/product-cross.webp'
import productDetail from '../assets/images/product-hero-detail.webp'
import { productFeatures } from '../data/site'

const icons = {
  drumstick: Drumstick,
  sprout: Sprout,
  bug: Bug,
  package: Package,
  utensils: Utensils,
  factory: Factory,
}

const gallery = [
  {
    src: productTop,
    alt: 'Milanesa de pollo K’rix servida sobre pizarra con ensalada de pepino',
    label: 'Presentación',
  },
  {
    src: productCross,
    alt: 'Corte transversal de una milanesa K’rix que muestra su textura interior',
    label: 'Textura',
  },
  {
    src: productDetail,
    alt: 'Detalle de milanesa empanizada K’rix recién preparada',
    label: 'Detalle',
  },
]

const facts = [
  { label: 'Base', value: 'Pollo' },
  { label: 'Ingredientes alternativos', value: 'Soya · harina de grillo' },
  { label: 'Formato', value: 'Milanesa' },
  { label: 'Uso', value: 'Versátil y de fácil preparación' },
]

export default function Product() {
  const [activeImage, setActiveImage] = useState(0)
  const current = gallery[activeImage]

  return (
    <section id="krix" className="grain relative overflow-hidden bg-forest-950 text-cream-50">
      <div
        className="pointer-events-none absolute top-[-15%] right-[-8%] size-[38rem] rounded-full opacity-[0.18] blur-3xl"
        style={{ background: 'radial-gradient(circle, #d2ae5b 0%, transparent 68%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-[-20%] left-[-10%] size-[30rem] rounded-full opacity-[0.14] blur-3xl"
        style={{ background: 'radial-gradient(circle, #2e7257 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="container-x section-pad relative">
        <div className="grid gap-8 border-b border-cream-50/10 pb-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <Reveal>
            <p className="eyebrow text-gold-400">
              <span className="eyebrow-line" aria-hidden="true" />
              02 — Nuestro producto
            </p>
            <h2 className="h2 mt-5 max-w-2xl">
              K’rix: una nueva propuesta de <span className="italic text-gold-400">proteína</span>.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-md text-[0.94rem] leading-relaxed text-cream-100/60 lg:ml-auto">
              Una milanesa que parte de lo familiar y explora nuevas posibilidades en la
              formulación de productos cárnicos.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <Reveal direction="left" className="relative">
            <div className="relative overflow-hidden rounded-[1.75rem] border border-cream-50/12 bg-forest-900">
              <img
                key={current.src}
                src={current.src}
                alt={current.alt}
                width="900"
                height="1125"
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-forest-950/10"
                aria-hidden="true"
              />
              <div className="absolute top-4 left-4 rounded-xl bg-cream-50 p-2.5 shadow-lg">
                <img
                  src={krixLogo}
                  alt="K’rix, milanesa de pollo"
                  width="1100"
                  height="691"
                  className="h-11 w-auto"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[0.58rem] font-bold tracking-[0.2em] text-cream-100/60 uppercase">
                    {current.label}
                  </p>
                  <p className="mt-1 font-display text-xl text-cream-50">Hecho para tu mesa</p>
                </div>
                <span className="rounded-full border border-cream-50/20 bg-forest-950/40 px-3 py-1.5 text-[0.6rem] font-bold tracking-[0.1em] uppercase backdrop-blur">
                  {String(activeImage + 1).padStart(2, '0')} / 03
                </span>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-3">
              {gallery.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`Ver imagen: ${image.label}`}
                  aria-pressed={activeImage === index}
                  className={`img-zoom relative aspect-[4/3] overflow-hidden rounded-xl border-2 transition-all duration-300 ${
                    activeImage === index
                      ? 'border-gold-400 opacity-100'
                      : 'border-transparent opacity-55 hover:opacity-90'
                  }`}
                >
                  <img
                    src={image.src}
                    alt=""
                    width="900"
                    height="675"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-forest-950/55 px-2 py-1 text-[0.56rem] font-bold tracking-[0.1em] text-cream-50 uppercase backdrop-blur-sm">
                    {image.label}
                  </span>
                </button>
              ))}
            </div>

            <div className="absolute -right-3 -bottom-10 hidden rotate-[8deg] rounded-[1.4rem] bg-cream-50 p-2 shadow-2xl lg:block">
              <img
                src={badge}
                alt="Sello K’áax con harina de grillo"
                width="900"
                height="900"
                className="w-24 rounded-[1rem]"
                loading="lazy"
                decoding="async"
              />
            </div>
          </Reveal>

          <Reveal direction="right" delay={100}>
            <div className="space-y-4 text-[0.94rem] leading-relaxed text-cream-100/70">
              <p>
                K’rix es una propuesta de milanesa desarrollada por K’áax, elaborada a base de
                pollo e incorporando ingredientes como soya, con la posibilidad de integrar harina
                de grillo como fuente alternativa de proteína en el desarrollo de formulaciones
                innovadoras.
              </p>
              <p>
                Nuestro producto busca ofrecer una alternativa práctica, versátil y de fácil
                preparación, manteniendo las características de un alimento familiar mientras
                explora nuevas posibilidades en la formulación de productos cárnicos.
              </p>
              <p className="font-medium text-cream-50/90">
                K’rix representa nuestra apuesta por la innovación alimentaria y el aprovechamiento
                de fuentes alternativas de proteína.
              </p>
            </div>

            <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-cream-50/12 bg-cream-50/12 sm:grid-cols-2">
              {facts.map((fact) => (
                <div key={fact.label} className="bg-forest-900/80 px-4 py-3.5">
                  <p className="text-[0.56rem] font-bold tracking-[0.16em] text-gold-400/80 uppercase">
                    {fact.label}
                  </p>
                  <p className="mt-1 text-[0.82rem] font-semibold text-cream-50/90">{fact.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {productFeatures.map((feature, index) => {
                const Icon = icons[feature.icon]
                return (
                  <Reveal
                    key={feature.title}
                    delay={index * 60}
                    className="group rounded-xl border border-cream-50/10 bg-cream-50/[0.035] p-4 transition duration-300 hover:border-gold-500/35 hover:bg-cream-50/[0.06]"
                  >
                    <span className="inline-flex size-9 items-center justify-center rounded-lg bg-gold-500/12 text-gold-300 transition group-hover:bg-gold-500 group-hover:text-forest-950">
                      <Icon className="size-4.5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-3 text-[0.85rem] font-bold text-cream-50">{feature.title}</h3>
                    <p className="mt-1.5 text-[0.76rem] leading-relaxed text-cream-100/55">
                      {feature.text}
                    </p>
                  </Reveal>
                )
              })}
            </div>

            <div className="mt-7 flex items-start gap-2.5 rounded-xl border border-gold-500/20 bg-gold-500/[0.06] px-4 py-3">
              <Info className="mt-0.5 size-4 shrink-0 text-gold-400" aria-hidden="true" />
              <p className="text-[0.72rem] leading-relaxed text-cream-100/55">
                La incorporación de harina de grillo forma parte del desarrollo de formulaciones
                innovadoras y de la exploración de nuevas fuentes de proteína.
              </p>
            </div>

            <a href="#innovacion" className="btn btn-gold mt-7">
              Descubre la diferencia
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
