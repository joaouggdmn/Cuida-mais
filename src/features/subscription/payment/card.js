// Validações de cartão feitas no navegador, só para a simulação.
// O número completo e o CVV nunca saem do formulário.

/** A ordem importa: Elo e Hipercard começam com dígitos que também são de Visa e Master. */
const BRANDS = [
  { name: 'Elo', pattern: /^(4011|4312|4389|4514|4576|5041|5066|5067|509|6277|6362|6363|650|6516|6550)/, lengths: [16] },
  { name: 'Hipercard', pattern: /^(606282|3841)/, lengths: [13, 16, 19] },
  { name: 'Amex', pattern: /^3[47]/, lengths: [15], cvvLength: 4 },
  { name: 'Mastercard', pattern: /^(5[1-5]|2[2-7])/, lengths: [16] },
  { name: 'Visa', pattern: /^4/, lengths: [13, 16, 19] },
]

const MAX_DIGITS = 19

export const onlyDigits = (value) => value.replace(/\D/g, '')

export function detectBrand(number) {
  const digits = onlyDigits(number)
  return digits ? (BRANDS.find((brand) => brand.pattern.test(digits)) ?? null) : null
}

/** Agrupa os dígitos de 4 em 4 (Amex: 4-6-5). */
export function formatCardNumber(value) {
  const digits = onlyDigits(value).slice(0, MAX_DIGITS)
  if (detectBrand(digits)?.name === 'Amex') {
    return [digits.slice(0, 4), digits.slice(4, 10), digits.slice(10, 15)].filter(Boolean).join(' ')
  }
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ')
}

/** "MM/AA" */
export function formatExpiry(value) {
  const digits = onlyDigits(value).slice(0, 4)
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits
}

/** Algoritmo de Luhn: o dígito verificador que todo número de cartão tem. */
export function passesLuhn(digits) {
  let sum = 0
  for (let index = 0; index < digits.length; index += 1) {
    let digit = Number(digits[digits.length - 1 - index])
    if (index % 2 === 1) {
      digit *= 2
      if (digit > 9) digit -= 9
    }
    sum += digit
  }
  return digits.length > 0 && sum % 10 === 0
}

function isExpiryValid(expiry, now = new Date()) {
  const match = /^(\d{2})\/(\d{2})$/.exec(expiry)
  if (!match) return false
  const month = Number(match[1])
  const year = 2000 + Number(match[2])
  if (month < 1 || month > 12) return false
  // Vale até o último dia do mês impresso.
  return new Date(year, month, 1) > now
}

/** Erros do formulário de cartão, por campo. Objeto vazio = tudo certo. */
export function validateCard({ number, name, expiry, cvv }) {
  const errors = {}
  const digits = onlyDigits(number)
  const brand = detectBrand(digits)

  if (!digits) errors.number = 'Informe o número do cartão.'
  else if (!brand || !brand.lengths.includes(digits.length) || !passesLuhn(digits))
    errors.number = 'Confira o número do cartão.'

  if (name.trim().split(/\s+/).length < 2) errors.name = 'Informe o nome como está impresso no cartão.'

  if (!expiry) errors.expiry = 'Informe a validade.'
  else if (!isExpiryValid(expiry)) errors.expiry = 'Validade inválida ou vencida.'

  const cvvLength = brand?.cvvLength ?? 3
  if (onlyDigits(cvv).length !== cvvLength) errors.cvv = `O CVV tem ${cvvLength} dígitos.`

  return errors
}
