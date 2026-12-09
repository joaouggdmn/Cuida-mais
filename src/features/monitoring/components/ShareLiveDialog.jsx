import { LuMessageCircle, LuShare2, LuShieldAlert } from 'react-icons/lu'
import { toast } from 'sonner'
import { CopyButton } from '@/components/ui/CopyButton'
import { Dialog, DialogCloseButton } from '@/components/ui/Dialog'
import { getCaregiver } from '@/mocks/caregivers'
import { formatRelativeDay, formatTime, fromISODate } from '@/utils/date'
import { buildShareUrl, createShareToken, getLiveWindow } from '../session'

const buttonClassName =
  'inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full px-5 font-extrabold transition'

function buildMessage({ caregiver, booking, url }) {
  const { startsAt, endsAt } = getLiveWindow(booking)
  const day = formatRelativeDay(fromISODate(booking.date)).toLowerCase()
  return (
    // Texto neutro: quem envia pode ser o próprio idoso ou o familiar responsável.
    `Olá! Tem um atendimento do CUIDA+ com ${caregiver.name} (${caregiver.role}) ${day}, ` +
    `das ${formatTime(startsAt)} às ${formatTime(endsAt)}. Você pode acompanhar ao vivo, com imagem, som ` +
    `e localização, por este link: ${url}`
  )
}

/** Diálogo para mandar o link da transmissão a alguém de confiança (WhatsApp, compartilhar ou copiar). */
export function ShareLiveDialog({ booking, open, onClose }) {
  const caregiver = getCaregiver(booking.caregiverId)
  if (!caregiver) return null

  const url = buildShareUrl(createShareToken(booking))
  const message = buildMessage({ caregiver, booking, url })
  const { endsAt } = getLiveWindow(booking)
  const canShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function'

  const share = async () => {
    try {
      await navigator.share({ title: 'Acompanhe a visita ao vivo', text: message })
    } catch (error) {
      // Fechar a janela de compartilhar sem escolher nada não é erro.
      if (error?.name !== 'AbortError') toast.error('Não foi possível compartilhar', { description: 'Copie o link e envie.' })
    }
  }

  return (
    <Dialog open={open} onClose={onClose} labelledBy="compartilhar-ao-vivo">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="section-kicker">ACOMPANHAMENTO AO VIVO</p>
          <h2 id="compartilhar-ao-vivo" className="font-display mt-2 text-2xl font-semibold text-[#12395a]">
            Enviar para alguém de confiança
          </h2>
        </div>
        <DialogCloseButton onClick={onClose} />
      </div>

      <p className="mt-3 leading-relaxed text-[#5b748b]">
        Quem abrir o link vê a imagem, ouve o som e acompanha a localização da visita de{' '}
        <strong className="text-[#173f62]">{caregiver.name}</strong>. O link para de funcionar às{' '}
        <strong className="text-[#173f62]">{formatTime(endsAt)}</strong>.
      </p>

      <label htmlFor="link-ao-vivo" className="mt-5 block text-sm font-bold text-[#245a82]">
        Link da visita
      </label>
      <input
        id="link-ao-vivo"
        type="text"
        readOnly
        value={url}
        onFocus={(event) => event.target.select()}
        className="mt-2 w-full rounded-xl border bg-[#f7fbff] px-4 py-3 text-sm text-[#173f62] outline-none focus:border-[#2d7bbf]"
      />

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a
          href={`https://wa.me/?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noreferrer"
          className={`${buttonClassName} bg-[#2d7bbf] text-white hover:bg-[#236596]`}
        >
          <LuMessageCircle size={18} aria-hidden="true" />
          WhatsApp
        </a>
        {canShare && (
          <button
            type="button"
            onClick={share}
            className={`${buttonClassName} border bg-white text-[#1f5e8d] hover:bg-[#e5f3ff]`}
          >
            <LuShare2 size={18} aria-hidden="true" />
            Compartilhar
          </button>
        )}
        <CopyButton text={url} label="Copiar link" className="min-h-12 flex-1 px-5 text-base" />
      </div>

      <p className="mt-5 flex items-start gap-3 rounded-2xl bg-[#fff6e8] p-4 text-sm leading-relaxed text-[#6b5323]">
        <LuShieldAlert size={18} className="mt-0.5 shrink-0 text-[#a3640c]" aria-hidden="true" />
        <span>
          Mande só para quem você confia. Quem tiver o link consegue assistir até o fim da visita. Gravar a tela ou
          divulgar a transmissão é proibido.
        </span>
      </p>
    </Dialog>
  )
}
