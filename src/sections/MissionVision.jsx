import { Compass, Eye } from 'lucide-react'
import Reveal from '../components/Reveal'

export default function MissionVision() {
  return (
    <section className="section-pad relative overflow-hidden bg-cream-50">
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-px w-[70%] -translate-x-1/2"
        style={{
          background:
            'linear-gradient(to right, transparent, rgba(194,154,63,0.45), transparent)',
        }}
        aria-hidden="true"
      />
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center">
            <span className="eyebrow-line" aria-hidden="true" />
            04 — Propósito
            <span className="eyebrow-line" aria-hidden="true" />
          </p>
          <h2 className="h2 mt-5 text-forest-900">
            Lo que nos <span className="italic-gold">mueve</span>.
          </h2>
          <p className="mt-5 text-[0.94rem] leading-relaxed text-forest-900/60">
            Una mirada clara hacia dónde vamos y cómo queremos aportar a la evolución de las
            alternativas alimenticias.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal direction="left">
            <article className="grain relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-forest-900 p-7 text-cream-50 sm:p-9">
              <div
                className="pointer-events-none absolute -top-20 -right-16 size-64 rounded-full opacity-25 blur-2xl"
                style={{ background: 'radial-gradient(circle, #d2ae5b 0%, transparent 70%)' }}
                aria-hidden="true"
              />
              <div className="relative flex items-start justify-between gap-4">
                <span className="inline-flex size-12 items-center justify-center rounded-xl border border-gold-500/30 bg-gold-500/10 text-gold-300">
                  <Compass className="size-5.5" aria-hidden="true" />
                </span>
                <span className="font-display text-5xl leading-none text-cream-50/10">01</span>
              </div>
              <p className="relative mt-8 text-[0.62rem] font-bold tracking-[0.2em] text-gold-400 uppercase">
                Misión
              </p>
              <h3 className="relative mt-2 font-display text-2xl leading-snug text-cream-50 sm:text-[1.7rem]">
                Productos innovadores con potencial nutricional.
              </h3>
              <p className="relative mt-4 flex-1 text-[0.88rem] leading-relaxed text-cream-100/65">
                Desarrollar productos alimenticios innovadores mediante la incorporación de
                ingredientes alternativos y procesos de producción eficientes, ofreciendo
                propuestas prácticas, de calidad y con potencial nutricional, que respondan a las
                nuevas necesidades de la industria y los consumidores.
              </p>
              <div className="relative mt-7 h-px w-full bg-cream-50/10" aria-hidden="true" />
              <p className="relative mt-4 text-[0.66rem] font-bold tracking-[0.14em] text-cream-100/35 uppercase">
                Innovación · Calidad · Eficiencia
              </p>
            </article>
          </Reveal>

          <Reveal direction="right" delay={100}>
            <article className="relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-gold-500/25 bg-cream-100 p-7 text-forest-900 sm:p-9">
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold-500 via-gold-300 to-transparent"
                aria-hidden="true"
              />
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex size-12 items-center justify-center rounded-xl border border-forest-900/12 bg-cream-50 text-forest-700 shadow-sm">
                  <Eye className="size-5.5" aria-hidden="true" />
                </span>
                <span className="font-display text-5xl leading-none text-forest-900/10">02</span>
              </div>
              <p className="mt-8 text-[0.62rem] font-bold tracking-[0.2em] text-gold-600 uppercase">
                Visión
              </p>
              <h3 className="mt-2 font-display text-2xl leading-snug text-forest-900 sm:text-[1.7rem]">
                Ser reconocidos por integrar nuevas fuentes de proteína.
              </h3>
              <p className="mt-4 flex-1 text-[0.88rem] leading-relaxed text-forest-900/65">
                Consolidarnos como una empresa innovadora dentro de la industria alimentaria,
                reconocida por el desarrollo de productos que integran nuevas fuentes de proteína,
                tecnología de procesamiento y compromiso con la calidad, contribuyendo a la
                evolución de las alternativas alimenticias.
              </p>
              <div className="mt-7 h-px w-full bg-forest-900/10" aria-hidden="true" />
              <p className="mt-4 text-[0.66rem] font-bold tracking-[0.14em] text-forest-900/40 uppercase">
                Tecnología · Compromiso · Evolución
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
