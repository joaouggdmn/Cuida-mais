import { LuArrowRight } from 'react-icons/lu'
import { Link, NavLink } from 'react-router-dom'
import { CaregiverAvatar } from '@/features/caregivers/components/CaregiverAvatar'
import { UnreadBadge } from '@/layouts/app/UnreadBadge'
import { getCaregiver } from '@/mocks/caregivers'
import { formatMessageDate } from '@/utils/date'

const itemClassName = ({ isActive }) =>
  `flex items-center gap-3 px-4 py-4 transition sm:px-5 ${isActive ? 'bg-[#e5f3ff]' : 'hover:bg-[#f7fbff]'}`

/** Conversas com mensagens e, depois delas, os profissionais agendados com quem ainda não houve conversa. */
export function ConversationList({ conversations, startableCaregiverIds = [] }) {
  const started = conversations.filter(({ messages }) => messages.length > 0)

  if (started.length === 0 && startableCaregiverIds.length === 0) {
    return (
      <div className="p-6 text-center text-[#5b748b]">
        <p>Nenhuma conversa ainda. O chat com o profissional é liberado depois do agendamento.</p>
        <Link
          to="/agenda"
          className="mt-3 inline-flex min-h-11 items-center gap-2 font-extrabold text-[#2d7bbf] underline-offset-4 hover:underline"
        >
          Ir para a agenda
          <LuArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    )
  }

  return (
    <ul className="divide-y">
      {started.map(({ caregiverId, unread, messages }) => {
        const caregiver = getCaregiver(caregiverId)
        const last = messages.at(-1)
        if (!caregiver) return null
        return (
          <li key={caregiverId}>
            <NavLink to={`/chat/${caregiverId}`} className={itemClassName}>
              <CaregiverAvatar caregiver={caregiver} />
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-2">
                  <span className="truncate font-extrabold text-[#173f62]">{caregiver.name}</span>
                  <span className={`shrink-0 text-xs ${unread > 0 ? 'font-extrabold text-[#2d7bbf]' : 'text-[#7190a8]'}`}>
                    {formatMessageDate(last.sentAt)}
                  </span>
                </span>
                <span className="mt-0.5 flex items-center justify-between gap-2">
                  <span className={`truncate text-sm ${unread > 0 ? 'font-bold text-[#245a82]' : 'text-[#5b748b]'}`}>
                    {last.from === 'me' ? 'Você: ' : ''}
                    {last.text}
                  </span>
                  <UnreadBadge count={unread} className="shrink-0" />
                </span>
              </span>
            </NavLink>
          </li>
        )
      })}
      {startableCaregiverIds.map((caregiverId) => {
        const caregiver = getCaregiver(caregiverId)
        if (!caregiver) return null
        return (
          <li key={caregiverId}>
            <NavLink to={`/chat/${caregiverId}`} className={itemClassName}>
              <CaregiverAvatar caregiver={caregiver} />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-extrabold text-[#173f62]">{caregiver.name}</span>
                <span className="mt-0.5 block truncate text-sm text-[#2d7bbf]">Toque para começar a conversa</span>
              </span>
            </NavLink>
          </li>
        )
      })}
    </ul>
  )
}
