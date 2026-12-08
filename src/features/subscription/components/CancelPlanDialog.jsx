import { useId } from 'react'
import { LuTriangleAlert } from 'react-icons/lu'
import { Dialog, DialogCloseButton } from '@/components/ui/Dialog'

export function CancelPlanDialog({ open, plan, onConfirm, onClose }) {
  const titleId = useId()

  const confirm = () => {
    onConfirm()
    onClose()
  }

  return (
    <Dialog open={open} onClose={onClose} labelledBy={titleId}>
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fdf0ee] text-[#b83c2d]">
          <LuTriangleAlert size={24} aria-hidden="true" />
        </span>
        <DialogCloseButton onClick={onClose} />
      </div>

      <h2 id={titleId} className="font-display mt-5 text-3xl font-semibold tracking-[-0.03em] text-[#12395a]">
        Cancelar o plano {plan?.name}?
      </h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-[#4d6980]">
        <li>Você não poderá fazer novos agendamentos.</li>
        <li>O chat com os profissionais fica bloqueado.</li>
        <li>Os atendimentos já agendados continuam marcados.</li>
      </ul>
      <p className="mt-3 text-sm text-[#5b748b]">Você pode assinar de novo quando quiser.</p>

      <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onClose}
          className="min-h-12 rounded-full border bg-white px-6 font-extrabold text-[#1f5e8d] transition hover:bg-[#e5f3ff]"
        >
          Manter plano
        </button>
        <button
          type="button"
          onClick={confirm}
          className="min-h-12 rounded-full bg-[#b83c2d] px-6 font-extrabold text-white transition hover:bg-[#9a3125] active:scale-[0.98]"
        >
          Cancelar plano
        </button>
      </div>
    </Dialog>
  )
}
