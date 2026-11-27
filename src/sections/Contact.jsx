import { useState } from 'react'
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react'
import Reveal from '../components/Reveal'
import Instagram from '../components/Instagram'
import { site } from '../data/site'

const initialValues = { name: '', email: '', subject: '', message: '', company: '' }

function validate(values) {
  const errors = {}
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Escribe tu nombre (mínimo 2 caracteres).'
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Escribe un correo electrónico válido.'
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Indica un asunto de al menos 3 caracteres.'
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Cuéntanos un poco más (mínimo 10 caracteres).'
  }
  return errors
}

export default function Contact() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [serverError, setServerError] = useState('')

  const update = (field) => (event) => {
    const next = { ...values, [field]: event.target.value }
    setValues(next)
    if (errors[field]) {
      const nextErrors = { ...errors }
      delete nextErrors[field]
      setErrors(nextErrors)
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0]
      document.getElementById(`contact-${first}`)?.focus()
      return
    }
    if (values.company?.trim()) {
      setSent(true)
      return
    }

    setSending(true)
    setServerError('')
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || 'http://localhost:8080'}/api/contact`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
          }),
        },
      )
      if (!response.ok) throw new Error('Request failed')
      setSent(true)
      setValues(initialValues)
    } catch {
      setServerError('No fue posible enviar tu mensaje. Inténtalo nuevamente.')
    } finally {
      setSending(false)
    }
  }

  const reset = () => {
    setValues(initialValues)
    setErrors({})
    setSent(false)
    setServerError('')
  }

  return (
    <section id="contacto" className="section-pad relative overflow-hidden bg-cream-50">
      <div
        className="pointer-events-none absolute -top-20 right-[-12%] size-[30rem] rounded-full opacity-60 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(194,154,63,0.14) 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div className="container-x relative">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-end">
          <Reveal direction="left">
            <div className="grain relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-forest-900 p-7 text-cream-50 sm:p-9">
              <div
                className="pointer-events-none absolute -top-20 -right-20 size-72 rounded-full opacity-25 blur-2xl"
                style={{ background: 'radial-gradient(circle, #d2ae5b 0%, transparent 70%)' }}
                aria-hidden="true"
              />
              <p className="relative text-[0.6rem] font-bold tracking-[0.2em] text-gold-400 uppercase">
                K’ÁAX — Innovación alimentaria
              </p>
              <h3 className="relative mt-3 font-display text-2xl leading-snug">
                Hablemos de nuevas posibilidades.
              </h3>
              <p className="relative mt-3 text-[0.84rem] leading-relaxed text-cream-100/60">
                Escríbenos para conocer más sobre K’rix, nuestra propuesta de valor o posibles
                colaboraciones.
              </p>

              <ul className="relative mt-8 space-y-5">
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="group flex items-start gap-3.5"
                  >
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-cream-50/15 bg-cream-50/5 text-gold-300 transition group-hover:border-gold-400/50 group-hover:bg-gold-500 group-hover:text-forest-950">
                      <Mail className="size-4" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-[0.56rem] font-bold tracking-[0.16em] text-cream-100/40 uppercase">
                        Correo electrónico
                      </span>
                      <span className="mt-0.5 block text-[0.86rem] font-semibold text-cream-50/90">
                        {site.email}
                      </span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={site.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-start gap-3.5"
                  >
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-cream-50/15 bg-cream-50/5 text-gold-300 transition group-hover:border-gold-400/50 group-hover:bg-gold-500 group-hover:text-forest-950">
                      <Instagram className="size-4" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-[0.56rem] font-bold tracking-[0.16em] text-cream-100/40 uppercase">
                        Instagram
                      </span>
                      <span className="mt-0.5 block text-[0.86rem] font-semibold text-cream-50/90">
                        {site.instagramHandle}
                      </span>
                    </span>
                  </a>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-cream-50/15 bg-cream-50/5 text-gold-300">
                    <MapPin className="size-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[0.56rem] font-bold tracking-[0.16em] text-cream-100/40 uppercase">
                      Ubicación
                    </span>
                    <span className="mt-0.5 block text-[0.86rem] font-semibold text-cream-50/90">
                      {site.location}
                    </span>
                  </span>
                </li>
                <li className="mt-3">
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${site.email}&su=${encodeURIComponent('K' + String.fromCharCode(8217) + 'áax — Contacto')}&body=${encodeURIComponent('Nombre: Visitante%0ACorreo: %0Asunto: %0AMensaje:')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center rounded-[1.75rem] border border-gold-500/30 bg-gold-500/10 text-gold-300 py-3 transition hover:bg-gold-500/20 hover:text-forest-950"
                  >
                    Enviar un correo directo
                    <ArrowUpRight className="size-4 ml-2" aria-hidden="true" />
                  </a>
                </li>
              </ul>
              <p className="mt-8 text-[0.93rem] leading-relaxed text-forest-900/60 lg:ml-auto">
                Estamos desarrollando nuevas propuestas para la industria alimentaria y nos interesa
                compartir nuestra innovación contigo.
              </p>
            </div>
          </Reveal>

          <Reveal direction="left" delay={100}>
            <p className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              09 — Contacto
            </p>
            <h2 className="h2 mt-5 max-w-2xl text-forest-900">
              Conoce más sobre <span className="italic-gold">K’áax</span>.
            </h2>
          </Reveal>
        </div>
      </div>
    </section>
  )
}