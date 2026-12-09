import { useNow } from '@/hooks/useNow'
import { getLiveBookings } from '../session'

/** Agendamentos com a transmissão ligada agora. Reavalia a cada 15 s, para o card aparecer e sumir sozinho. */
export function useLiveBookings(bookings) {
  const now = useNow(15_000)
  return { now, live: getLiveBookings(bookings, now) }
}
