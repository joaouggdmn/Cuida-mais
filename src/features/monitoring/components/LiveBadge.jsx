import { LuEyeOff } from 'react-icons/lu'

/** Selo "AO VIVO" com o ponto pulsando, ou "PAUSA DE PRIVACIDADE" quando `paused`. */
export function LiveBadge({ paused = false, className = '' }) {
  if (paused) {
    return (
      <span
        className={`inline-flex items-center gap-2 rounded-full bg-[#fff3d9] px-3 py-1.5 text-xs font-extrabold tracking-[0.1em] text-[#8a560b] ${className}`}
      >
        <LuEyeOff size={14} aria-hidden="true" />
        PAUSA DE PRIVACIDADE
      </span>
    )
  }

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full bg-[#d93a2b] px-3 py-1.5 text-xs font-extrabold tracking-[0.12em] text-white ${className}`}
    >
      <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full rounded-full bg-white opacity-75 motion-safe:animate-ping" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
      </span>
      AO VIVO
    </span>
  )
}
