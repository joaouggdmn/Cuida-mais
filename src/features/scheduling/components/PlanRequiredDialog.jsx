import { useId } from 'react'
import { LuSparkles } from 'react-icons/lu'
import { Dialog, DialogCloseButton } from '@/components/ui/Dialog'
import { getEntryPlanFor, getProfessionLabel } from '@/features/subscription/plans'
import { formatLongDate } from '@/utils/date'

/** Aparece ao tocar num horário sem plano ativo. `slot` = { caregiver, date, time } abre; null fecha. */
export function PlanRequiredDialog({ slot, onSeePlans, onClose }) {
  const titleId = useId()
  const entryPlan = slot && getEntryPlanFor(slot.caregiver.profession)

  return (
    <Dialog open={Boolean(slot)} onClose={onClose} labelledBy={titleId}>
      {slot && (
        <>
          <div className="flex items-start justify-between gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e5f3ff] text-[#1f5e8d]">
              <LuSparkles size={24} aria-hidden="true" />
            </span>
            <DialogCloseButton onClick={onClose} />
          </div>

          <h2 id={titleId} className="font-display mt-5 text-3xl font-semibold tracking-[-0.03em] text-[#12395a]">
            Escolha um plano para agendar
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-[#4d6980]">
            Para confirmar o atendimento com <strong className="text-[#12395a]">{slot.caregiver.name}</strong>,{' '}
            {formatLongDate(slot.date).toLowerCase()}, às {slot.time}, você precisa de um plano ativo.
          </p>
          {entryPlan && (
            <p className="mt-3 rounded-2xl bg-[#e5f3ff] p-4 leading-relaxed text-[#245a82]">
              {getProfessionLabel(slot.caregiver.profession)} está incluso a partir do plano{' '}
              <strong className="text-[#12395a]">{entryPlan.name}</strong>.
            </p>
          )}
          <p className="mt-2 text-sm text-[#5b748b]">Depois do pagamento, você volta direto para este horário.</p>

          <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="min-h-12 rounded-full border bg-white px-6 font-extrabold text-[#1f5e8d] transition hover:bg-[#e5f3ff]"
            >
              Agora não
            </button>
            <button
              type="button"
              onClick={onSeePlans}
              className="min-h-12 rounded-full bg-[#2d7bbf] px-6 font-extrabold text-white transition hover:bg-[#236596] active:scale-[0.98]"
            >
              Ver planos
            </button>
          </div>
        </>
      )}
    </Dialog>
  )
}
