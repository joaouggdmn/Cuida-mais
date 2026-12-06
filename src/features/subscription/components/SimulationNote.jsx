import { LuFlaskConical } from 'react-icons/lu'

/** Aviso de que o pagamento é de mentira, com dicas para testar. */
export function SimulationNote({ children }) {
  return (
    <p className="flex items-start gap-3 rounded-2xl border border-dashed border-[#e0c48f] bg-[#fffaf0] p-4 text-sm leading-relaxed text-[#6b5323]">
      <LuFlaskConical size={18} className="mt-0.5 shrink-0 text-[#a3640c]" aria-hidden="true" />
      <span>{children}</span>
    </p>
  )
}
