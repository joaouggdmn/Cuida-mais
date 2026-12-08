import { LuLock, LuMessageSquareText, LuSparkles } from 'react-icons/lu'
import { Link, Navigate, useParams } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import { PageHeader } from '@/components/ui/PageHeader'
import { getCaregiver } from '@/mocks/caregivers'
import { ConversationList } from '../components/ConversationList'
import { ConversationThread } from '../components/ConversationThread'
import { useChat } from '../hooks/useChat'
import { useChatAccess } from '../hooks/useChatAccess'

const HEADER = {
  kicker: 'CHAT',
  title: 'Conversas',
  description: 'Fale com os profissionais que você agendou para combinar os detalhes do cuidado.',
}

export function ChatPage() {
  const { caregiverId } = useParams()
  const { conversations } = useChat()
  const { hasActivePlan, bookedCaregiverIds, canChatWith } = useChatAccess()
  const caregiver = caregiverId ? getCaregiver(caregiverId) : null

  if (caregiverId && !caregiver) return <Navigate to="/chat" replace />
  if (!hasActivePlan) return <LockedChat />

  const conversation = conversations.find((item) => item.caregiverId === caregiverId)
  // Profissionais já agendados que ainda não têm conversa: aparecem na lista para começar uma.
  const startableCaregiverIds = bookedCaregiverIds.filter(
    (id) => !conversations.some((item) => item.caregiverId === id && item.messages.length > 0),
  )

  return (
    <>
      {/* No celular, a conversa aberta ocupa a tela toda; o título só aparece na lista. */}
      <div className={caregiver ? 'hidden lg:block' : undefined}>
        <PageHeader {...HEADER} />
      </div>

      {/* Alturas descontam a barra do topo, a barra inferior e o respiro do layout (no desktop, o cabeçalho). */}
      <div
        className={`overflow-hidden rounded-[1.6rem] border bg-white shadow-[0_9px_30px_rgba(24,57,90,0.06)] lg:mt-8 lg:grid lg:h-[calc(100dvh-17.5rem)] lg:min-h-[30rem] lg:grid-cols-[320px_1fr] ${
          caregiver ? 'h-[calc(100dvh-12rem)] min-h-[24rem] sm:h-[calc(100dvh-13rem)]' : 'mt-6'
        }`}
      >
        <div className={`lg:h-full lg:overflow-y-auto lg:border-r ${caregiver ? 'hidden lg:block' : ''}`}>
          <ConversationList conversations={conversations} startableCaregiverIds={startableCaregiverIds} />
        </div>

        <div className={`h-full min-h-0 ${caregiver ? '' : 'hidden lg:block'}`}>
          {caregiver ? (
            <ConversationThread
              key={caregiver.id}
              caregiver={caregiver}
              conversation={conversation}
              canChat={canChatWith(caregiver.id)}
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center p-8 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e5f3ff] text-[#1f5e8d]">
                <LuMessageSquareText size={28} aria-hidden="true" />
              </span>
              <p className="font-display mt-4 text-2xl font-semibold text-[#12395a]">Escolha uma conversa</p>
              <p className="mt-2 max-w-xs text-[#5b748b]">As mensagens com os profissionais aparecem aqui.</p>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

/** Sem plano ativo, o chat fica fechado. */
function LockedChat() {
  return (
    <>
      <PageHeader {...HEADER} />
      <Card aria-labelledby="chat-bloqueado" className="mt-8 flex flex-col items-center px-6 py-14 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e5f3ff] text-[#1f5e8d]">
          <LuLock size={26} aria-hidden="true" />
        </span>
        <h2 id="chat-bloqueado" className="font-display mt-5 text-3xl font-semibold tracking-[-0.03em] text-[#12395a]">
          Assine um plano para conversar
        </h2>
        <p className="mt-3 max-w-md leading-relaxed text-[#5b748b]">
          O chat com o profissional é liberado depois do agendamento, para vocês combinarem os detalhes do cuidado.
        </p>
        <Link
          to="/planos"
          className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#2d7bbf] px-6 font-extrabold text-white transition hover:bg-[#236596] active:scale-[0.98]"
        >
          <LuSparkles size={18} aria-hidden="true" />
          Ver planos
        </Link>
      </Card>
    </>
  )
}
