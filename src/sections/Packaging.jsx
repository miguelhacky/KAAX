import { ArrowRight, BadgeCheck, Leaf, Package, ShieldCheck, Sparkles } from 'lucide-react'
import Reveal from '../components/Reveal'
import { packagingOne, packagingTwo } from '../data/site'

const packagingDetails = [
  { label: 'Marca', value: 'K’rix' },
  { label: 'Empresa', value: 'K’áax' },
  { label: 'Tipo de producto', value: 'Milanesa de pollo' },
  { label: 'Propuesta', value: 'Incorporación de ingredientes alternativos como soya' },
  { label: 'Presentación', value: 'Según el diseño del empaque' },
  { label: 'Preparación', value: 'Producto destinado a diferentes preparaciones culinarias' },
]

const packagingHighlights = [
  { icon: BadgeCheck, title: 'Identidad visual de K’rix', text: 'Diseño pensado para reconocer la marca al instante.' },
  { icon: Package, title: 'Presentación del producto', text: 'Imagen comercial orientada a destacar el empaque.' },
  { icon: ShieldCheck, title: 'Información de la marca', text: 'Datos clave entregados de forma clara al consumidor.' },
  { icon: Sparkles, title: 'Diseño orientado al consumidor', text: 'Facilita la identificación y comprensión del producto.' },
  { icon: Leaf, title: 'Imagen comercial de K’áAX', text: 'Comunicación visual alineada con la identidad corporativa.' },
]

export function PackagingOne() {
  const detail = packagingDetails[0]

  return (
    <section className="section-pad relative overflow-hidden bg-forest-950 text-cream-50">
      <div
        className="pointer-events-none absolute top-0 right-[-12%] size-[36rem] rounded-full opacity-[0.12] blur-3xl"
        style={{ background: 'radial-gradient(circle, #c29a3f 0%, transparent 68%)' }}
        aria-hidden="true"
      />
      <div className="grain relative">
        <div className="container-x relative py-16 lg:py-24">
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
            <Reveal direction="left" className="max-w-xl">
              <p className="eyebrow text-gold-400">
                <span className="eyebrow-line" aria-hidden="true" />
                Empaque K’rix
              </p>
              <h2 className="h2 mt-6 text-cream-50">
                K’rix: presentación y <span className="italic text-gold-400">calidad</span> en cada
                empaque.
              </h2>
              <p className="mt-6 text-[0.95rem] leading-relaxed text-cream-100/70">
                El empaque de K’rix está pensado para ofrecer una presentación práctica, atractiva y
                funcional, que permita identificar fácilmente el producto y comunicar la identidad de
                K’ÁAX.
              </p>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-cream-100/70">
                Su diseño busca transmitir confianza, innovación y calidad, destacando la propuesta de
                milanesa elaborada a base de pollo con incorporación de ingredientes proteicos
                alternativos.
              </p>

              <dl className="mt-8 grid gap-3 sm:grid-cols-2">
                {packagingDetails.map((row) => (
                  <div
                    key={row.label}
                    className="rounded-2xl border border-cream-50/12 bg-cream-50/5 px-4 py-3 backdrop-blur-sm"
                  >
                    <dt className="text-[0.6rem] font-bold tracking-[0.16em] text-cream-100/45 uppercase">
                      {row.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-cream-50">{row.value}</dd>
                  </div>
                ))}
              </dl>

              <a href="#contacto" className="btn btn-gold mt-9">
                Conocer la propuesta
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </Reveal>

            <Reveal direction="right" delay={140} className="relative mx-auto w-full max-w-md">
              <div className="arch relative aspect-[4/5] overflow-hidden rounded-[8rem_8rem_2rem_2rem] border border-cream-50/15 bg-forest-900 shadow-2xl">
                <img
                  src={packagingOne.image}
                  alt="Empaque de la propuesta K’rix"
                  width="900"
                  height="1125"
                  loading="lazy"
                  decoding="async"
                  className="img-zoom h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/25 to-transparent" />
              </div>
              <div className="mt-5 flex items-center gap-3 rounded-2xl border border-gold-500/25 bg-gold-500/10 px-5 py-4 backdrop-blur-sm">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-gold-500/20 text-gold-300">
                  <Package className="size-4" aria-hidden="true" />
                </span>
                <p className="text-[0.78rem] leading-relaxed text-cream-100/75">
                  {detail.label}: <span className="font-bold text-cream-50">{detail.value}</span>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

export function PackagingTwo() {
  return (
    <section className="section-pad relative overflow-hidden bg-cream-50">
      <div className="container-x relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
          <Reveal direction="left" className="max-w-xl">
            <p className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              Identidad K’rix
            </p>
            <h2 className="h2 mt-6 text-forest-900">
              Diseño, identidad y <span className="italic-gold">experiencia</span> K’rix.
            </h2>
            <p className="mt-6 text-[0.95rem] leading-relaxed text-forest-900/70">
              Cada detalle de la presentación de K’rix busca reflejar la identidad de K’áax y su
              compromiso con el desarrollo de propuestas innovadoras dentro de la industria
              alimentaria.
            </p>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-forest-900/70">
              Nuestro concepto de empaque combina una identidad visual reconocible con una
              presentación orientada a destacar las características del producto y facilitar su
              identificación por parte de los consumidores.
            </p>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-forest-900/70">
              La presentación de K’rix representa nuestra apuesta por integrar innovación alimentaria,
              practicidad y una imagen comercial competitiva.
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {packagingHighlights.map((item) => (
                <li key={item.title} className="flex items-start gap-3 rounded-2xl border border-forest-900/10 bg-cream-50 p-4">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-forest-900 text-gold-300">
                    <item.icon className="size-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[0.88rem] font-bold text-forest-900">{item.title}</span>
                    <span className="mt-1 block text-[0.76rem] leading-relaxed text-forest-900/60">
                      {item.text}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal direction="right" delay={140} className="relative mx-auto w-full max-w-md">
            <div className="arch-soft relative aspect-[4/5] overflow-hidden rounded-[8rem_8rem_2rem_2rem] bg-cream-200 shadow-soft">
              <img
                src={packagingTwo.image}
                alt="Presentación comercial de K’rix"
                width="900"
                height="1125"
                loading="lazy"
                decoding="async"
                className="img-zoom h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/30 to-transparent" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
