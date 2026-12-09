import { LuCirclePlay } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { CaregiverAvatar } from '@/features/caregivers/components/CaregiverAvatar'
import { getCaregiver } from '@/mocks/caregivers'
import { formatTime } from '@/utils/date'
import { createShareToken, getLiveStatus, getLiveWindow, getWatchPath } from '../session'
import { LiveBadge } from './LiveBadge'
import { ShareLiveButton } from './ShareLiveButton'

const lightButton =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-5 font-extrabold text-[#123f66] transition hover:bg-[#e5f3ff]'
const outlineButton =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-5 font-extrabold text-white transition hover:bg-white/10'

/** Destaque do Início enquanto a câmera da visita está transmitindo: assistir ou mandar o link. */
export function LiveVisitCard({ booking, now }) {
  const caregiver = getCaregiver(booking.caregiverId)
  if (!caregiver) return null

  const liveWindow = getLiveWindow(booking)
  const paused = getLiveStatus(liveWindow, now) === 'paused'
  const started = now >= liveWindow.startsAt
  const titleId = `ao-vivo-${booking.id}`

  return (
    <section aria-labelledby={titleId} className="rounded-[1.8rem] bg-[#123f66] p-7 text-white sm:p-8">
      <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <LiveBadge paused={paused} />
          <h2 id={titleId} className="font-display mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
            Acompanhamento ao vivo ligado
          </h2>
          <div className="mt-5 flex items-center gap-4 rounded-2xl bg-white/10 p-4">
            <CaregiverAvatar caregiver={caregiver} />
            <div className="min-w-0">
              <p className="truncate font-extrabold">{caregiver.name}</p>
              <p className="text-sm text-[#d7e7f5]">
                {started
                  ? `Visita em andamento, até as ${formatTime(liveWindow.endsAt)}`
                  : `Chegando. A visita começa às ${formatTime(liveWindow.startsAt)}`}
              </p>
            </div>
          </div>
          {paused && (
            <p className="mt-4 text-sm leading-relaxed text-[#ffe2a8]">
              Imagem e som em pausa de privacidade (banho ou higiene). Voltam sozinhos.
            </p>
          )}
        </div>

        <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
          <Link to={getWatchPath(createShareToken(booking))} className={lightButton}>
            <LuCirclePlay size={18} aria-hidden="true" />
            Assistir agora
          </Link>
          <ShareLiveButton booking={booking} className={outlineButton} />
        </div>
      </div>

      <p className="mt-6 text-sm leading-relaxed text-[#b9d9f3]">
        Imagem, som e localização da câmera corporal do profissional. Mande o link só para quem você confia: ele para
        de funcionar às {formatTime(liveWindow.endsAt)}.
      </p>
    </section>
  )
}
