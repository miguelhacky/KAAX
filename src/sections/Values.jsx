import {
  BadgeCheck,
  HeartHandshake,
  Leaf,
  Lightbulb,
  ShieldCheck,
  Users,
} from 'lucide-react'
import Reveal from '../components/Reveal'
import { values } from '../data/site'

const icons = {
  lightbulb: Lightbulb,
  'badge-check': BadgeCheck,
  'shield-check': ShieldCheck,
  leaf: Leaf,
  'heart-handshake': HeartHandshake,
  users: Users,
}

export default function Values() {
  return (
    <section className="section-pad relative overflow-hidden bg-cream-100">
      <div className="dot-grid pointer-events-none absolute top-16 right-8 h-40 w-40 opacity-40" aria-hidden="true" />
      <div className="container-x relative">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              05 — Nuestros valores
            </p>
            <h2 className="h2 mt-5 max-w-xl text-forest-900">
              Principios que se convierten en <span className="italic-gold">producto</span>.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-md text-[0.93rem] leading-relaxed text-forest-900/60 lg:ml-auto">
              Cada etapa de desarrollo y producción está guiada por una forma de trabajar que
              combina exigencia, curiosidad y compromiso con las personas.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value, index) => {
            const Icon = icons[value.icon]
            return (
              <Reveal key={value.title} delay={index * 70} className="h-full">
                <article className="group card-lift relative flex h-full flex-col overflow-hidden rounded-2xl border border-forest-900/10 bg-cream-50 p-6">
                  <span
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gold-500 transition-transform duration-500 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <div className="flex items-start justify-between">
                    <span className="inline-flex size-11 items-center justify-center rounded-xl bg-forest-900/5 text-forest-700 transition duration-300 group-hover:bg-forest-900 group-hover:text-gold-300">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="text-[0.6rem] font-bold tracking-[0.14em] text-forest-900/25">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-xl text-forest-900">{value.title}</h3>
                  <p className="mt-2.5 flex-1 text-[0.83rem] leading-relaxed text-forest-900/58">
                    {value.text}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
