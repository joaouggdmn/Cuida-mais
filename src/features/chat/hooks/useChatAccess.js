import { useMemo } from 'react'
import { useBookings } from '@/features/scheduling/hooks/useBookings'
import { useSubscription } from '@/features/subscription/hooks/useSubscription'
import { canChatWithCaregiver } from '../chatAccess'

/** Quem tem plano ativo conversa com os profissionais com quem já agendou. */
export function useChatAccess() {
  const { hasActivePlan } = useSubscription()
  const { bookings } = useBookings()

  return useMemo(() => {
    const bookedCaregiverIds = [...new Set(bookings.map((booking) => booking.caregiverId))]
    return {
      hasActivePlan,
      bookedCaregiverIds,
      canChatWith: (caregiverId) => canChatWithCaregiver(caregiverId, { hasActivePlan, bookings }),
    }
  }, [hasActivePlan, bookings])
}
