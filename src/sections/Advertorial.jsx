import { ArrowRight, ArrowUpRight, Leaf, Sparkles } from 'lucide-react'
import Reveal from '../components/Reveal'
import heroProduct from '../assets/images/hero-product.webp'
import heroProductSm from '../assets/images/hero-product-sm.webp'

export default function Advertorial() {
  return (
    <section className="section-pad relative overflow-hidden bg-forest-950 text-cream-50">
      <div
        className="pointer-events-none absolute top-0 right-[-15%] size-[40rem] rounded-full opacity-[0.14] blur-3xl"
        style={{ background: 'radial-gradient(circle, #d2ae5b 0%, transparent 68%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-[-20%] left-[-12%] size-[34rem] rounded-full opacity-[0.1] blur-3xl"
        style={{ background: 'radial-gradient(circle, #6f8f74 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div className="grain relative">
        <div className="container-x relative grid items-center gap-14 py-16 lg:grid-cols-[1fr_0.9fr] lg:gap-20 lg:py-24">
          <Reveal direction="left" className="max-w-xl">
            <p className="eyebrow text-gold-400">
              <span className="eyebrow-line" aria-hidden="true" />
              Campaña K’áax
            </p>
            <h2 className="h2 mt-6 text-cream-50">
              K’áax: <span className="italic text-gold-400">Innovación</span> que transforma tu
              alimentación.
            </h2>
            <p className="mt-6 text-[0.95rem] leading-relaxed text-cream-100/70">
              Descubre una nueva forma de disfrutar la proteína. En K’áax desarrollamos propuestas
              alimenticias innovadoras que combinan ingredientes tradicionales con fuentes
              alternativas de proteína, apostando por la calidad, la practicidad y el futuro de la
              alimentación.
            </p>

            <blockquote className="mt-8 border-l-2 border-gold-500 pl-5">
              <p className="font-display text-2xl leading-snug text-cream-50/95 sm:text-[1.7rem]">
                “Más proteína en cada bocado.”
              </p>
              <p className="mt-2 text-[0.62rem] font-bold tracking-[0.2em] text-gold-400/80 uppercase">
                Slogan de K’áax
              </p>
            </blockquote>

            <a href="#krix" className="btn btn-gold mt-9">
              Descubre K’rix
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>

            <p className="mt-5 inline-flex items-center gap-2 text-[0.72rem] font-semibold tracking-[0.14em] text-cream-100/45 uppercase">
              <Sparkles className="size-3.5 text-gold-400" aria-hidden="true" />
              Próxima generación de proteína
            </p>
          </Reveal>

          <Reveal direction="right" delay={140} className="relative mx-auto w-full max-w-md">
            <div className="arch-soft relative aspect-[4/5] overflow-hidden rounded-[8rem_8rem_2rem_2rem] border border-cream-50/15 bg-forest-900 shadow-2xl">
              <img
                src={heroProductSm}
                srcSet={`${heroProductSm} 600w, ${heroProduct} 1100w`}
                sizes="(min-width: 1024px) 30vw, 88vw"
                alt="K’áax: propuesta de proteína alternativa K’rix"
                width="1100"
                height="1375"
                fetchPriority="high"
                decoding="async"
                className="img-zoom h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/30 to-transparent" />
              <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-forest-950/50 px-3.5 py-2 text-[0.6rem] font-bold tracking-[0.16em] text-gold-300 uppercase backdrop-blur-md">
                <Leaf className="size-3.5" aria-hidden="true" />
                Campaña
              </div>
            </div>
            <div
              className="pointer-events-none absolute -top-6 -right-4 size-28 rounded-full border border-gold-500/30"
              aria-hidden="true"
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
