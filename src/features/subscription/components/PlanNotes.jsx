import { LuHeart } from 'react-icons/lu'
import { PLAN_NOTES } from '../plans'

/** Mensagem "Cuidar é uma parceria", exibida abaixo dos planos. */
export function PlanNotes({ className = '' }) {
  const { partnership, closing, signature } = PLAN_NOTES

  return (
    <section
      aria-labelledby="planos-parceria"
      className={`rounded-[1.6rem] border border-[#b9d9f3] bg-[#e5f3ff] p-6 sm:p-8 ${className}`}
    >
      <h3
        id="planos-parceria"
        className="font-display flex items-center gap-3 text-2xl font-semibold tracking-[-0.03em] text-[#12395a]"
      >
        <LuHeart size={22} className="shrink-0 text-[#2d7bbf]" aria-hidden="true" />
        {partnership.title}
      </h3>
      <p className="mt-3 max-w-3xl text-lg leading-relaxed text-[#245a82]">{partnership.text}</p>
      <p className="font-display mt-5 text-xl font-semibold italic text-[#12395a]">{closing}</p>
      <p className="mt-1 text-sm font-extrabold text-[#2d7bbf]">— {signature}</p>
    </section>
  )
}
