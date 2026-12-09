import { fromISODate } from '@/utils/date'

/** Duração de cada atendimento. Os horários da agenda são de 2 em 2 horas, então 1 hora não encavala. */
export const VISIT_MINUTES = 60

const MINUTE = 60_000

/** Início e fim do atendimento como `Date` (horário local). */
export function getVisitTimes(booking) {
  const [hours, minutes] = booking.time.split(':').map(Number)
  const start = fromISODate(booking.date)
  start.setHours(hours, minutes, 0, 0)
  return { start, end: new Date(start.getTime() + VISIT_MINUTES * MINUTE) }
}

/** Se o atendimento já terminou. */
export function hasVisitEnded(booking, now = new Date()) {
  return getVisitTimes(booking).end <= now
}

/** Se o atendimento já começou (e ainda não terminou). */
export function isVisitInProgress(booking, now = new Date()) {
  const { start, end } = getVisitTimes(booking)
  return start <= now && now < end
}
