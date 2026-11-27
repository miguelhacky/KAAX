import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Volver al inicio de la página"
      className={`fixed right-5 bottom-5 z-40 inline-flex size-11 items-center justify-center rounded-full border border-cream-50/20 bg-forest-900 text-cream-50 shadow-xl transition-all duration-500 hover:bg-forest-800 sm:right-7 sm:bottom-7 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <ArrowUp className="size-4.5" aria-hidden="true" />
    </button>
  )
}
