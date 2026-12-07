// "Processador" de pagamentos falso. Nada aqui cobra de verdade.
// Quando o gateway (ex.: Mercado Pago) entrar, ele substitui este módulo.
import { addDays } from '@/utils/date'
import { detectBrand, onlyDigits } from './card'

export const PIX_EXPIRES_MS = 10 * 60_000
export const PIX_AUTO_APPROVE_MS = 10_000
const CARD_PROCESSING_MS = 1_500
const CONFIRMATION_MS = 1_000
/** CVV que simula um cartão recusado. */
export const DECLINED_CVV = '000'
export const TEST_CARD = '4242 4242 4242 4242'

export class PaymentDeclinedError extends Error {
  name = 'PaymentDeclinedError'
}

const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms))

const randomDigits = (count) =>
  Array.from(window.crypto.getRandomValues(new Uint8Array(count)), (byte) => byte % 10).join('')

function approved(method, amount, extra = {}) {
  return { id: window.crypto.randomUUID(), method, amount, paidAt: new Date().toISOString(), ...extra }
}

/** Crédito ou débito. Guarda só a bandeira e os 4 últimos dígitos. */
export async function chargeCard({ type, number, cvv, amount }) {
  await wait(CARD_PROCESSING_MS)
  if (onlyDigits(cvv) === DECLINED_CVV) {
    throw new PaymentDeclinedError('Pagamento recusado pelo banco (simulação). Tente outro cartão.')
  }
  const digits = onlyDigits(number)
  return approved(type, amount, { card: { brand: detectBrand(digits)?.name ?? 'Cartão', last4: digits.slice(-4) } })
}

// Campo no formato do PIX "copia e cola": id (2 dígitos) + tamanho (2 dígitos) + valor.
const field = (id, value) => `${id}${String(value.length).padStart(2, '0')}${value}`

/** Código PIX de mentira, com a cara do real. O recebedor é "SIMULACAO", então nenhum banco aceita. */
export function createPixCharge({ amount }) {
  const code = [
    field('00', '01'),
    field('26', field('00', 'br.gov.bcb.pix') + field('01', window.crypto.randomUUID())),
    field('52', '0000'),
    field('53', '986'),
    field('54', amount.toFixed(2)),
    field('58', 'BR'),
    field('59', 'CUIDA SIMULACAO'),
    field('60', 'CRICIUMA'),
    field('62', field('05', `SIM${randomDigits(10)}`)),
    '6304',
    randomDigits(4),
  ].join('')
  return { code, expiresAt: Date.now() + PIX_EXPIRES_MS }
}

export async function confirmPixPayment({ amount }) {
  await wait(CONFIRMATION_MS)
  return approved('pix', amount)
}

/** Boleto de mentira: linha digitável com 47 dígitos e vencimento em 3 dias. O banco "000" não existe. */
export function createBoleto({ amount }) {
  const cents = String(Math.round(amount * 100)).padStart(10, '0')
  const digits = `0009${randomDigits(28)}${randomDigits(1)}${randomDigits(4)}${cents}`
  const line = [
    `${digits.slice(0, 5)}.${digits.slice(5, 10)}`,
    `${digits.slice(10, 15)}.${digits.slice(15, 21)}`,
    `${digits.slice(21, 26)}.${digits.slice(26, 32)}`,
    digits.slice(32, 33),
    digits.slice(33),
  ].join(' ')
  return { line, dueDate: addDays(new Date(), 3) }
}

export async function confirmBoletoPayment({ amount }) {
  await wait(CONFIRMATION_MS)
  return approved('boleto', amount)
}
