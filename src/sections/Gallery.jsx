import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import Reveal from '../components/Reveal'
import { galleryImages } from '../data/site'

export default function Gallery() {
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    if (!selected) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setSelected(null)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [selected])

  const current = selected ? galleryImages.find((item) => item.id === selected) : null

  return (
    <section id="galeria" className="section-pad relative overflow-hidden bg-cream-100">
      <div className="container-x relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center">
            <span className="eyebrow-line" aria-hidden="true" />
            Galería K’áax
          </p>
          <h2 className="h2 mt-5 text-forest-900">
            Una empresa, <span className="italic-gold">varias promesas.</span>
          </h2>
          <p className="lead mt-5">
            Logotipo, producto, campaña, planta e identidad de empaque: los pilares visuales que
            construyen la propuesta de K’áax.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((item, index) => (
            <Reveal key={item.id} delay={(index % 3) * 90} className="h-full">
              <button
                type="button"
                onClick={() => setSelected(item.id)}
                className="group card card-lift img-zoom relative aspect-[4/3] w-full overflow-hidden text-left"
                aria-haspopup="dialog"
                aria-label={`Ampliar imagen: ${item.label}`}
              >
                <img
                  src={item.src}
                  alt={item.label}
                  width="900"
                  height="675"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <span className="absolute inset-0 bg-forest-950/0 transition group-hover:bg-forest-950/45" />
                <span className="absolute inset-0 flex items-center justify-center opacity-0 transition group-hover:opacity-100">
                  <span className="inline-flex size-14 items-center justify-center rounded-full bg-gold-500 text-forest-950 shadow-lg transition group-hover:scale-110">
                    <X className="size-5" aria-hidden="true" />
                  </span>
                </span>
                <span className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-forest-950/85 to-transparent p-5">
                  <span className="block font-display text-lg text-cream-50">{item.label}</span>
                  <span className="mt-1 block text-[0.62rem] font-bold tracking-[0.18em] text-gold-300 uppercase">
                    Ver ampliación
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {current && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={current.label}
        >
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="absolute inset-0 h-full w-full bg-forest-950/80 backdrop-blur-sm"
            aria-label="Cerrar galería"
          />
          <figure className="arch relative max-h-[85vh] w-full max-w-2xl overflow-hidden rounded-[2rem] border border-cream-50/15 bg-forest-900 shadow-2xl">
            <img
              src={current.src}
              alt={current.label}
              width="900"
              height="675"
              className="max-h-[60vh] w-full object-cover"
            />
            <figcaption className="flex items-center justify-between gap-4 p-5">
              <div>
                <p className="font-display text-lg text-cream-50">{current.label}</p>
                <p className="mt-1 text-[0.62rem] font-bold tracking-[0.18em] text-gold-300 uppercase">
                  K’áax · Galería
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-cream-50/20 text-cream-100 transition hover:bg-cream-50 hover:text-forest-950"
                aria-label="Cerrar"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  )
}
