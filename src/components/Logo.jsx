import goldLogo from '../assets/brand/kaax-gold.png'
import creamLogo from '../assets/brand/kaax-cream.png'

export default function Logo({
  variant = 'dark',
  className = '',
  tagline = true,
  taglineClassName = '',
}) {
  const light = variant === 'light'
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <img
        src={light ? creamLogo : goldLogo}
        alt="K’áax"
        width="900"
        height="202"
        className="h-8 w-auto sm:h-9"
        draggable="false"
      />
      {tagline && (
        <span
          className={`hidden flex-col border-l pl-3 leading-none sm:flex ${
            light
              ? 'border-cream-50/25 text-cream-100/75'
              : 'border-forest-900/15 text-forest-800/70'
          } ${taglineClassName}`}
        >
          <span className="text-[0.52rem] font-bold tracking-[0.2em] uppercase">
            Innovación
          </span>
          <span className="mt-1 text-[0.52rem] font-bold tracking-[0.2em] uppercase">
            alimentaria
          </span>
        </span>
      )}
    </span>
  )
}
