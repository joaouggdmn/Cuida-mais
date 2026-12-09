import { useCallback, useState } from 'react'
import { LuBarcode, LuLoaderCircle } from 'react-icons/lu'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { formatShortDate } from '@/utils/date'
import { formatPrice } from '../plans'
import { confirmBoletoPayment, createBoleto } from '../payment/simulatePayment'
import { usePaymentRunner } from '../payment/usePaymentRunner'
import { primaryButton } from './buttonStyles'
import { CopyButton } from '@/components/ui/CopyButton'
import { SimulationNote } from '@/components/ui/SimulationNote'

/** Código de barras só decorativo, desenhado a partir dos dígitos da linha. */
function FakeBarcode({ line }) {
  let x = 0
  const bars = []
  for (const [index, char] of [...line.replace(/\D/g, '')].entries()) {
    const width = (Number(char) % 3) + 1
    bars.push(<rect key={index} x={x} y="0" width={width} height="40" />)
    x += width + ((Number(char) + index) % 2) + 1
  }
  return (
    <svg viewBox={`0 0 ${x} 40`} preserveAspectRatio="none" className="h-14 w-full" aria-hidden="true">
      <g fill="#12395a">{bars}</g>
    </svg>
  )
}

export function BoletoPayment({ amount, onPaid }) {
  const { user } = useAuth()
  const [boleto, setBoleto] = useState(null)
  const { processing, run } = usePaymentRunner(onPaid)

  const confirm = useCallback(() => run(() => confirmBoletoPayment({ amount })), [run, amount])

  if (!boleto) {
    return (
      <div className="space-y-5">
        <p className="leading-relaxed text-[#4d6980]">
          O boleto sai em nome de <strong className="text-[#12395a]">{user.name}</strong> e vence em 3 dias. O plano é
          liberado quando o pagamento compensar.
        </p>
        <button type="button" onClick={() => setBoleto(createBoleto({ amount }))} className={primaryButton}>
          <LuBarcode size={18} aria-hidden="true" />
          Gerar boleto
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border bg-[#f7fbff] p-5">
        <dl className="grid gap-4 @md:grid-cols-2">
          <div>
            <dt className="text-xs font-extrabold uppercase tracking-[0.1em] text-[#5b748b]">Valor</dt>
            <dd className="mt-1 text-lg font-extrabold text-[#12395a]">{formatPrice(amount)}</dd>
          </div>
          <div>
            <dt className="text-xs font-extrabold uppercase tracking-[0.1em] text-[#5b748b]">Vencimento</dt>
            <dd className="mt-1 text-lg font-extrabold text-[#12395a]">{formatShortDate(boleto.dueDate)}</dd>
          </div>
        </dl>
        <div className="mt-5 rounded-xl bg-white p-3">
          <FakeBarcode line={boleto.line} />
        </div>
        <p className="mt-4 text-xs font-extrabold uppercase tracking-[0.1em] text-[#5b748b]">Linha digitável</p>
        <p className="mt-2 break-all font-mono text-sm leading-relaxed text-[#34566f]">{boleto.line}</p>
        <div className="mt-3">
          <CopyButton text={boleto.line.replace(/\D/g, '')} label="Copiar linha" />
        </div>
      </div>

      <p className="text-sm leading-relaxed text-[#5b748b]">
        Na vida real, o boleto leva até 3 dias úteis para compensar, e o plano só é liberado depois disso.
      </p>

      <button type="button" onClick={confirm} disabled={processing} className={`${primaryButton} w-full sm:w-auto`}>
        {processing && <LuLoaderCircle size={18} className="animate-spin" aria-hidden="true" />}
        {processing ? 'Compensando…' : 'Simular compensação'}
      </button>

      <SimulationNote>Simulação: este boleto não pode ser pago em nenhum banco.</SimulationNote>
    </div>
  )
}
