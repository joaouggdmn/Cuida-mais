import { LuFlaskConical } from 'react-icons/lu'

/** Aviso de que algo é só uma simulação (pagamento, transmissão ao vivo), com dicas para testar. */
export function SimulationNote({ children, className = '' }) {
  return (
    <p
      className={`flex items-start gap-3 rounded-2xl border border-dashed border-[#e0c48f] bg-[#fffaf0] p-4 text-sm leading-relaxed text-[#6b5323] ${className}`}
    >
      <LuFlaskConical size={18} className="mt-0.5 shrink-0 text-[#a3640c]" aria-hidden="true" />
      <span>{children}</span>
    </p>
  )
}
