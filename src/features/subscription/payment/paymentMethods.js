import { LuBarcode, LuCreditCard, LuQrCode, LuWallet } from 'react-icons/lu'

export const PAYMENT_METHODS = [
  { id: 'pix', label: 'PIX', description: 'Aprovado na hora', icon: LuQrCode },
  { id: 'credit', label: 'Cartão de crédito', description: 'Cobrança mensal automática', icon: LuCreditCard },
  { id: 'debit', label: 'Cartão de débito', description: 'Debitado na hora', icon: LuWallet },
  { id: 'boleto', label: 'Boleto', description: 'Compensa em até 3 dias úteis', icon: LuBarcode },
]

export function getPaymentMethod(id) {
  return PAYMENT_METHODS.find((method) => method.id === id) ?? null
}

/** "Cartão de crédito Visa •••• 4242", "PIX" ou "Boleto". */
export function describePayment(payment) {
  const label = getPaymentMethod(payment?.method)?.label ?? 'Pagamento'
  return payment?.card ? `${label} ${payment.card.brand} •••• ${payment.card.last4}` : label
}
