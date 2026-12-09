import { useCallback, useEffect, useState } from 'react'
import { LuLoaderCircle, LuQrCode } from 'react-icons/lu'
import { confirmPixPayment, createPixCharge, PIX_AUTO_APPROVE_MS } from '../payment/simulatePayment'
import { usePaymentRunner } from '../payment/usePaymentRunner'
import { primaryButton, secondaryButton } from './buttonStyles'
import { CopyButton } from '@/components/ui/CopyButton'
import { FakeQrCode } from './FakeQrCode'
import { SimulationNote } from '@/components/ui/SimulationNote'

const formatCountdown = (ms) => {
  const totalSeconds = Math.ceil(ms / 1000)
  return `${String(Math.floor(totalSeconds / 60)).padStart(2, '0')}:${String(totalSeconds % 60).padStart(2, '0')}`
}

export function PixPayment({ amount, onPaid }) {
  const [charge, setCharge] = useState(null)
  const [now, setNow] = useState(() => Date.now())
  const { processing, run } = usePaymentRunner(onPaid)
  const remaining = charge ? Math.max(0, charge.expiresAt - now) : 0
  const expired = charge !== null && remaining === 0

  const generate = () => {
    const next = createPixCharge({ amount })
    setNow(Date.now())
    setCharge(next)
  }

  const confirm = useCallback(() => run(() => confirmPixPayment({ amount })), [run, amount])

  // Relógio da validade do código.
  useEffect(() => {
    if (!charge) return undefined
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [charge])

  // Simula o banco avisando que o PIX caiu.
  useEffect(() => {
    if (!charge || charge.expiresAt <= Date.now()) return undefined
    const timer = window.setTimeout(confirm, PIX_AUTO_APPROVE_MS)
    return () => window.clearTimeout(timer)
  }, [charge, confirm])

  if (!charge) {
    return (
      <div className="space-y-5">
        <p className="leading-relaxed text-[#4d6980]">
          Gere o código e pague pelo app do seu banco, com o QR Code ou o PIX copia e cola. O plano é liberado na hora.
        </p>
        <button type="button" onClick={generate} className={primaryButton}>
          <LuQrCode size={18} aria-hidden="true" />
          Gerar código PIX
        </button>
      </div>
    )
  }

  if (expired) {
    return (
      <div className="space-y-4" role="alert">
        <p className="font-extrabold text-[#173f62]">O código PIX expirou.</p>
        <p className="text-[#5b748b]">Gere um novo código para continuar.</p>
        <button type="button" onClick={generate} className={secondaryButton}>
          Gerar novo código
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <div className="grid items-start gap-6 @lg:grid-cols-[11rem_1fr]">
        <FakeQrCode value={charge.code} className="mx-auto h-44 w-44 rounded-2xl border p-1" />
        <div className="min-w-0">
          <p
            className="inline-flex items-center gap-2 rounded-full bg-[#e5f3ff] px-3 py-1 text-sm font-bold text-[#1f5e8d]"
            aria-live="polite"
          >
            <LuLoaderCircle size={15} className="animate-spin" aria-hidden="true" />
            {processing ? 'Confirmando pagamento…' : 'Aguardando pagamento…'}
          </p>
          <p className="mt-3 text-sm text-[#5b748b]">
            O código expira em <strong className="font-extrabold text-[#12395a]">{formatCountdown(remaining)}</strong>
          </p>
          <p className="mt-4 text-xs font-extrabold uppercase tracking-[0.1em] text-[#5b748b]">PIX copia e cola</p>
          <p className="mt-2 break-all rounded-xl bg-[#f7fbff] p-3 font-mono text-xs leading-relaxed text-[#34566f]">
            {charge.code}
          </p>
          <div className="mt-3">
            <CopyButton text={charge.code} />
          </div>
        </div>
      </div>

      <button type="button" onClick={confirm} disabled={processing} className={`${primaryButton} w-full sm:w-auto`}>
        {processing && <LuLoaderCircle size={18} className="animate-spin" aria-hidden="true" />}
        {processing ? 'Confirmando pagamento…' : 'Já paguei'}
      </button>

      <SimulationNote>
        Simulação: este código não funciona em nenhum banco. O pagamento é aprovado sozinho em alguns segundos, ou na
        hora pelo botão “Já paguei”.
      </SimulationNote>
    </div>
  )
}
