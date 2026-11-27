import { Asterisk } from 'lucide-react'

const items = [
  'Más proteína en cada bocado',
  'K’rix',
  'Pollo · soya · grillo',
  'Innovación alimentaria',
  'Apatzingán, Michoacán',
]

function Row({ hidden = false }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <span key={item} className="flex items-center">
          <span className="px-7 font-display text-lg italic text-cream-100/90 sm:px-9 sm:text-xl">
            {item}
          </span>
          <Asterisk className="size-4 text-gold-500" aria-hidden="true" />
        </span>
      ))}
    </div>
  )
}

export default function Marquee() {
  return (
    <div className="marquee border-y border-gold-500/20 bg-forest-950 py-4">
      <div className="marquee-track">
        <Row />
        <Row hidden />
      </div>
    </div>
  )
}
