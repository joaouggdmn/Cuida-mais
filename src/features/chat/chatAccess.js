/**
 * Regra do chat: só conversa com o profissional quem tem plano ativo e já agendou com ele.
 * Agendamentos passados também contam, para o histórico continuar aberto.
 */
export function canChatWithCaregiver(caregiverId, { hasActivePlan, bookings }) {
  return hasActivePlan && bookings.some((booking) => booking.caregiverId === caregiverId)
}
