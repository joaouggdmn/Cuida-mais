import { useId } from 'react'
import { LuCalendarCheck } from 'react-icons/lu'
import { Dialog, DialogCloseButton } from '@/components/ui/Dialog'
import { CaregiverAvatar } from '@/features/caregivers/components/CaregiverAvatar'
import { formatLongDate } from '@/utils/date'

/** Confirmação do horário escolhido. `slot` = { caregiver, date, time } abre o diálogo; null fecha. */
export function ConfirmBookingDialog({ slot, onConfirm, onClose }) {
  const titleId = useId()

  const confirm = () => {
    onConfirm(slot)
    onClose()
  }

  return (
    <Dialog open={Boolean(slot)} onClose={onClose} labelledBy={titleId}>
      {slot && (
        <>
          <div className="flex items-start justify-between gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e5f3ff] text-[#1f5e8d]">
              <LuCalendarCheck size={24} aria-hidden="true" />
            </span>
            <DialogCloseButton onClick={onClose} />
          </div>

          <h2 id={titleId} className="font-display mt-5 text-3xl font-semibold tracking-[-0.03em] text-[#12395a]">
            Confirmar atendimento?
          </h2>

          <div className="mt-5 flex items-center gap-4 rounded-2xl bg-[#f7fbff] p-4">
            <CaregiverAvatar caregiver={slot.caregiver} />
            <div>
              <p className="font-extrabold text-[#173f62]">{slot.caregiver.name}</p>
              <p className="text-sm text-[#5b748b]">{slot.caregiver.role}</p>
            </div>
          </div>

          <p className="mt-4 text-lg text-[#245a82]">
            {formatLongDate(slot.date)}, às <strong className="font-extrabold text-[#12395a]">{slot.time}</strong>
          </p>
          <p className="mt-2 text-sm text-[#5b748b]">
            Depois de confirmar, o chat com o profissional é liberado para vocês combinarem os detalhes.
          </p>

          <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="min-h-12 rounded-full border bg-white px-6 font-extrabold text-[#1f5e8d] transition hover:bg-[#e5f3ff]"
            >
              Voltar
            </button>
            <button
              type="button"
              onClick={confirm}
              className="min-h-12 rounded-full bg-[#2d7bbf] px-6 font-extrabold text-white transition hover:bg-[#236596] active:scale-[0.98]"
            >
              Confirmar agendamento
            </button>
          </div>
        </>
      )}
    </Dialog>
  )
}
