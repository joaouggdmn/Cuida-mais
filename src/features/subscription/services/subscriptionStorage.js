import { getItem, setItem } from '@/lib/storage/storage'
import { addMonths } from '@/utils/date'
import { getMonthlyCharge } from '../plans'

// Uma assinatura por usuário. Na troca de plano, a nova substitui a anterior.
// Quando a API existir, só este módulo (e o pagamento simulado) precisa mudar.
const key = (userId) => `subscription:${userId}`

/**
 * @typedef {{ id: string, method: 'pix' | 'credit' | 'debit' | 'boleto', amount: number, paidAt: string,
 *   card?: { brand: string, last4: string } }} Payment
 * @typedef {{ id: string, userId: string, planId: string, price: number, status: 'active' | 'canceled',
 *   startedAt: string, renewsAt: string, canceledAt: string | null, payment: Payment,
 *   termsAcceptance: { version: string, termIds: string[], acceptedAt: string } }} Subscription
 */

/** @returns {Subscription | null} */
export function loadSubscription(userId) {
  const saved = getItem(key(userId))
  return saved && typeof saved === 'object' && saved.planId ? saved : null
}

/**
 * Ativa o plano depois de um pagamento aprovado. Só a bandeira e os 4 últimos dígitos do cartão são guardados.
 * `termsAcceptance` registra os termos aceitos antes do pagamento (versão e data).
 */
export function activateSubscription(userId, plan, payment, termsAcceptance) {
  const now = new Date()
  const subscription = {
    id: window.crypto.randomUUID(),
    userId,
    planId: plan.id,
    price: getMonthlyCharge(plan),
    status: 'active',
    startedAt: now.toISOString(),
    renewsAt: addMonths(now, 1).toISOString(),
    canceledAt: null,
    payment,
    termsAcceptance,
  }
  setItem(key(userId), subscription)
  return subscription
}

export function cancelSubscription(userId) {
  const current = loadSubscription(userId)
  if (!current) return null
  const canceled = { ...current, status: 'canceled', canceledAt: new Date().toISOString() }
  setItem(key(userId), canceled)
  return canceled
}
