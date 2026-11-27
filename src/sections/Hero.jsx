import { ArrowDown, ArrowUpRight, Bug, Drumstick, Sprout } from 'lucide-react'
import heroProduct from '../assets/images/hero-product.webp'
import heroProductSm from '../assets/images/hero-product-sm.webp'
import krixLogo from '../assets/brand/krix-logo.png'
import badge from '../assets/brand/kaax-badge.png'
import { heroStats } from '../data/site'

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-cream-100">
      <div className="hero-lines pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 right-[-12%] size-[42rem] rounded-full opacity-60 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(194,154,63,0.22) 0%, transparent 68%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-[-15%] size-[30rem] rounded-full opacity-50 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(33,92,69,0.12) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="container-x relative pt-12 pb-10 sm:pt-16 lg:pt-20 lg:pb-16">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div className="relative z-10">
            <p className="eyebrow hero-in">
              <span className="eyebrow-line" aria-hidden="true" />
              Innovación alimentaria · Michoacán
            </p>

            <h1 className="h1 hero-in mt-6 text-forest-900" style={{ '--hero-delay': '90ms' }}>
              Más <span className="italic-gold">proteína</span>
              <br />
              en cada bocado.
            </h1>

            <p
              className="lead hero-in mt-7 max-w-[34rem]"
              style={{ '--hero-delay': '170ms' }}
            >
              Innovamos en la industria alimentaria mediante el desarrollo de productos que
              combinan ingredientes convencionales con nuevas fuentes de proteína, ofreciendo
              alternativas prácticas, nutritivas y de calidad.
            </p>

            <div
              className="hero-in mt-9 flex flex-wrap items-center gap-3"
              style={{ '--hero-delay': '250ms' }}
            >
              <a href="#krix" className="btn btn-primary">
                Conoce K’rix
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <a href="#nosotros" className="btn btn-outline">
                Conoce nuestra empresa
                <ArrowDown className="size-4" aria-hidden="true" />
              </a>
            </div>

            <div
              className="hero-in mt-10 flex flex-wrap items-center gap-x-5 gap-y-3"
              style={{ '--hero-delay': '330ms' }}
            >
              <span className="text-[0.66rem] font-bold tracking-[0.18em] text-forest-800/45 uppercase">
                Nuestra fórmula
              </span>
              <span className="hidden h-4 w-px bg-forest-900/15 sm:block" aria-hidden="true" />
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.78rem] font-semibold text-forest-800/75">
                <li className="inline-flex items-center gap-2">
                  <Drumstick className="size-4 text-gold-600" aria-hidden="true" />
                  Pollo
                </li>
                <li className="inline-flex items-center gap-2">
                  <Sprout className="size-4 text-forest-500" aria-hidden="true" />
                  Soya
                </li>
                <li className="inline-flex items-center gap-2">
                  <Bug className="size-4 text-gold-600" aria-hidden="true" />
                  Harina de grillo
                </li>
              </ul>
            </div>
          </div>

          <div
            className="hero-in relative mx-auto w-full max-w-[30rem] lg:max-w-none"
            style={{ '--hero-delay': '180ms' }}
          >
            <div
              className="dot-grid absolute -top-6 -left-4 hidden h-28 w-28 opacity-70 sm:block"
              aria-hidden="true"
            />
            <div className="arch img-zoom relative aspect-[4/5] overflow-hidden border-[7px] border-cream-50 bg-forest-900 shadow-[0_40px_90px_-40px_rgba(6,24,18,0.55)]">
              <img
                src={heroProduct}
                srcSet={`${heroProductSm} 600w, ${heroProduct} 1100w`}
                sizes="(min-width: 1024px) 42vw, (min-width: 640px) 30rem, 92vw"
                alt="Milanesa de pollo empanizada K’rix servida sobre pizarra con ensalada fresca"
                width="1100"
                height="1375"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-forest-950/5 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3 text-cream-50">
                <div>
                  <p className="text-[0.58rem] font-bold tracking-[0.2em] text-cream-100/70 uppercase">
                    Producto insignia
                  </p>
                  <p className="mt-1 font-display text-3xl leading-none">K’rix</p>
                </div>
                <span className="rounded-full border border-cream-50/25 bg-cream-50/12 px-3 py-1.5 text-[0.62rem] font-bold tracking-[0.08em] uppercase backdrop-blur-md">
                  Milanesa de pollo
                </span>
              </div>
            </div>

            <div className="absolute -top-5 -right-2 hidden w-[6.6rem] rotate-[-7deg] rounded-[1.6rem] border border-forest-900/10 bg-cream-50 p-2 shadow-[0_22px_45px_-20px_rgba(6,24,18,0.45)] sm:block">
              <img
                src={badge}
                alt="Sello K’áax: milanesa de pollo con harina de grillo"
                width="900"
                height="900"
                className="h-auto w-full rounded-[1.15rem]"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="absolute -bottom-7 -left-3 w-[15.5rem] rounded-2xl border border-forest-900/10 bg-cream-50/95 p-4 shadow-[0_28px_55px_-30px_rgba(6,24,18,0.5)] backdrop-blur-md sm:-left-8">
              <div className="flex items-center gap-3">
                <img
                  src={krixLogo}
                  alt="Logotipo de K’rix"
                  width="1100"
                  height="691"
                  className="h-10 w-auto"
                  loading="lazy"
                  decoding="async"
                />
                <span className="h-8 w-px bg-forest-900/12" aria-hidden="true" />
                <div className="text-[0.63rem] leading-snug font-semibold text-forest-800/65">
                  Nueva
                  <br />
                  formulación
                </div>
              </div>
              <p className="mt-3 border-t border-forest-900/8 pt-2.5 text-[0.68rem] leading-snug text-forest-800/60">
                Pollo + soya + harina de grillo, en una propuesta familiar.
              </p>
            </div>

            <div className="absolute right-2 -bottom-5 hidden items-center gap-2.5 rounded-full border border-forest-900/10 bg-cream-50/95 px-4 py-2.5 shadow-lg backdrop-blur sm:flex">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest-500 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-forest-600" />
              </span>
              <span className="text-[0.66rem] font-bold tracking-[0.08em] text-forest-800/75 uppercase">
                Innovación en desarrollo
              </span>
            </div>
          </div>
        </div>

        <div className="mt-16 overflow-hidden rounded-2xl border border-forest-900/10 bg-cream-50/70 backdrop-blur-sm sm:mt-20">
          <dl className="grid grid-cols-1 divide-y divide-forest-900/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {heroStats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-4 px-6 py-5">
                <dt className="order-2">
                  <span className="block text-[0.64rem] font-bold tracking-[0.14em] text-forest-800/45 uppercase">
                    {stat.label}
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-forest-900">
                    {stat.detail}
                  </span>
                </dt>
                <dd className="order-1 font-display text-3xl leading-none text-gold-600">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
