import { getVisitTimes } from '@/features/scheduling/visit'
import { getCaregiver } from '@/mocks/caregivers'
import { fromISODate, toISODate } from '@/utils/date'
import { LEAD_MINUTES, PRIVACY_PAUSE, WATCH_PATH } from './config'

const MINUTE = 60_000
const TOKEN_VERSION = 1
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/
const VISIT_ID = /^[a-z0-9]{6,32}$/i

/**
 * Janela da transmissão de uma visita ({ date, time }):
 * abre `LEAD_MINUTES` antes do horário marcado e fecha quando o atendimento termina.
 */
export function getLiveWindow(visit) {
  const { start, end } = getVisitTimes(visit)
  return { opensAt: new Date(start.getTime() - LEAD_MINUTES * MINUTE), startsAt: start, endsAt: end }
}

/**
 * Situação da transmissão naquele momento:
 * `waiting` (ainda não abriu), `live`, `paused` (pausa de privacidade) ou `ended`.
 */
export function getLiveStatus(liveWindow, now = new Date()) {
  if (now < liveWindow.opensAt) return 'waiting'
  if (now >= liveWindow.endsAt) return 'ended'
  const minutesIn = (now - liveWindow.startsAt) / MINUTE
  if (minutesIn >= PRIVACY_PAUSE.fromMinute && minutesIn < PRIVACY_PAUSE.toMinute) return 'paused'
  return 'live'
}

/** Se a transmissão está ligada (ao vivo ou em pausa de privacidade). */
export function isLiveOpen(status) {
  return status === 'live' || status === 'paused'
}

/** Agendamentos com a transmissão ligada agora. */
export function getLiveBookings(bookings, now = new Date()) {
  return bookings.filter((booking) => isLiveOpen(getLiveStatus(getLiveWindow(booking), now)))
}

function toBase64Url(text) {
  return window.btoa(text).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromBase64Url(token) {
  const base64 = token.replace(/-/g, '+').replace(/_/g, '/')
  return window.atob(base64 + '='.repeat((4 - (base64.length % 4)) % 4))
}

function encodeToken({ id, caregiverId, date, time, demo = false }) {
  const payload = { v: TOKEN_VERSION, c: caregiverId, d: date, t: time, id }
  if (demo) payload.demo = 1
  return toBase64Url(JSON.stringify(payload))
}

/**
 * Token do link de acompanhamento. Leva só o profissional, a data, o horário e parte do id da visita:
 * nenhum dado pessoal do idoso. SIMULAÇÃO: na versão real, o token será opaco e validado pela API,
 * que também poderá revogá-lo.
 */
export function createShareToken(booking) {
  return encodeToken({
    id: booking.id.replace(/-/g, '').slice(0, 12),
    caregiverId: booking.caregiverId,
    date: booking.date,
    time: booking.time,
  })
}

/** Visita de demonstração que começa agora, para testar sem esperar o horário de um agendamento. */
export function createDemoToken(now = new Date(), caregiverId = 'maria') {
  const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
  const id = `demo${window.crypto.randomUUID().replace(/-/g, '').slice(0, 8)}`
  return encodeToken({ id, caregiverId, date: toISODate(now), time, demo: true })
}

/** Lê o token do link. Devolve `{ visit, caregiver, isDemo }` ou `null` se o link estiver incompleto ou adulterado. */
export function readShareToken(token) {
  if (typeof token !== 'string' || token.length > 300 || !/^[A-Za-z0-9_-]+$/.test(token)) return null

  let data
  try {
    data = JSON.parse(fromBase64Url(token))
  } catch {
    return null
  }
  if (!data || data.v !== TOKEN_VERSION) return null

  const caregiver = typeof data.c === 'string' ? getCaregiver(data.c) : null
  const validDate = typeof data.d === 'string' && ISO_DATE.test(data.d) && !Number.isNaN(fromISODate(data.d).getTime())
  const validTime = typeof data.t === 'string' && TIME.test(data.t)
  const validId = typeof data.id === 'string' && VISIT_ID.test(data.id)
  if (!caregiver || !validDate || !validTime || !validId) return null

  return {
    visit: { id: data.id, caregiverId: caregiver.id, date: data.d, time: data.t },
    caregiver,
    isDemo: data.demo === 1,
  }
}

/** Caminho da página de acompanhamento (para links dentro do app). */
export function getWatchPath(token) {
  return `${WATCH_PATH}/${token}`
}

/** Endereço completo do link, para enviar a outra pessoa. */
export function buildShareUrl(token) {
  return `${window.location.origin}${getWatchPath(token)}`
}
