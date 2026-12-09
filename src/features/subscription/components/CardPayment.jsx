import { useState } from 'react'
import { LuCircleAlert, LuLoaderCircle, LuLock } from 'react-icons/lu'
import { TextField } from '@/components/ui/TextField'
import { formatPrice } from '../plans'
import { detectBrand, formatCardNumber, formatExpiry, onlyDigits, validateCard } from '../payment/card'
import { chargeCard, DECLINED_CVV, PaymentDeclinedError, TEST_CARD } from '../payment/simulatePayment'
import { usePaymentRunner } from '../payment/usePaymentRunner'
import { primaryButton } from './buttonStyles'
import { SimulationNote } from '@/components/ui/SimulationNote'

const EMPTY = { number: '', name: '', expiry: '', cvv: '' }

/** Formulário de cartão de crédito ou débito (`type`). Só a bandeira e os 4 últimos dígitos saem daqui. */
export function CardPayment({ type, amount, onPaid }) {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [declined, setDeclined] = useState('')
  const { processing, run } = usePaymentRunner(onPaid)
  const brand = detectBrand(values.number)

  const update = (field, format) => (event) => {
    const { value } = event.target
    setValues((current) => ({ ...current, [field]: format ? format(value) : value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setDeclined('')
  }

  const submit = async (event) => {
    event.preventDefault()
    const found = validateCard(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    try {
      await run(() => chargeCard({ type, number: values.number, cvv: values.cvv, amount }))
    } catch (error) {
      if (!(error instanceof PaymentDeclinedError)) throw error
      setDeclined(error.message)
    }
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <p className="leading-relaxed text-[#4d6980]">
        {type === 'credit'
          ? `A mensalidade de ${formatPrice(amount)} é cobrada todo mês neste cartão, até você cancelar.`
          : `${formatPrice(amount)} são debitados agora da conta ligada ao cartão.`}
      </p>

      <TextField
        label="Número do cartão"
        value={values.number}
        onChange={update('number', formatCardNumber)}
        error={errors.number}
        inputMode="numeric"
        autoComplete="off"
        placeholder="0000 0000 0000 0000"
        hint={brand ? `Bandeira: ${brand.name}` : undefined}
      />
      <TextField
        label="Nome impresso no cartão"
        value={values.name}
        onChange={update('name', (value) => value.toUpperCase())}
        error={errors.name}
        autoComplete="off"
        placeholder="COMO ESTÁ NO CARTÃO"
      />
      <div className="grid grid-cols-2 gap-4">
        <TextField
          label="Validade"
          value={values.expiry}
          onChange={update('expiry', formatExpiry)}
          error={errors.expiry}
          inputMode="numeric"
          autoComplete="off"
          placeholder="MM/AA"
        />
        <TextField
          label="CVV"
          value={values.cvv}
          onChange={update('cvv', (value) => onlyDigits(value).slice(0, 4))}
          error={errors.cvv}
          inputMode="numeric"
          autoComplete="off"
          placeholder={brand?.cvvLength === 4 ? '0000' : '000'}
        />
      </div>

      {declined && (
        <p
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-[#f3c6bf] bg-[#fdf0ee] p-4 font-bold text-[#b83c2d]"
        >
          <LuCircleAlert size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
          {declined}
        </p>
      )}

      <button type="submit" disabled={processing} className={`${primaryButton} w-full`}>
        {processing ? (
          <LuLoaderCircle size={18} className="animate-spin" aria-hidden="true" />
        ) : (
          <LuLock size={18} aria-hidden="true" />
        )}
        {processing ? 'Processando pagamento…' : `Pagar ${formatPrice(amount)}`}
      </button>

      <SimulationNote>
        Simulação: não use um cartão de verdade. Teste com <strong>{TEST_CARD}</strong>, qualquer validade futura e CVV
        123. Com CVV {DECLINED_CVV}, o pagamento é recusado.
      </SimulationNote>
    </form>
  )
}
