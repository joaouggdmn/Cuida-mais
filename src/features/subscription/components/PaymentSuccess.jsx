import { LuCalendarPlus, LuCircleCheck } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import { formatFullDate } from '@/utils/date'
import { describePayment } from '../payment/paymentMethods'
import { formatPrice } from '../plans'
import { primaryButton, secondaryButton } from './buttonStyles'

export function PaymentSuccess({ plan, subscription, resumeSlot }) {
  return (
    <Card aria-labelledby="pagamento-aprovado" className="mx-auto mt-10 max-w-xl text-center sm:p-10">
      <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#dff3f0] text-[#1d6f66]">
        <LuCircleCheck size={34} aria-hidden="true" />
      </span>
      <h1
        id="pagamento-aprovado"
        className="font-display mt-6 text-4xl font-semibold tracking-[-0.04em] text-[#12395a]"
        tabIndex={-1}
      >
        Pagamento aprovado
      </h1>
      <p className="mt-3 text-lg leading-relaxed text-[#5b748b]">
        O plano <strong className="text-[#12395a]">{plan.name}</strong> está ativo. Agora você já pode agendar
        atendimentos com os profissionais do seu plano e conversar com quem você agendar.
      </p>

      <dl className="mt-7 divide-y rounded-2xl border bg-[#f7fbff] px-5 text-left">
        <div className="flex justify-between gap-4 py-3">
          <dt className="text-[#5b748b]">Pago</dt>
          <dd className="font-bold text-[#173f62]">{formatPrice(subscription.payment.amount)}</dd>
        </div>
        <div className="flex justify-between gap-4 py-3">
          <dt className="text-[#5b748b]">Forma de pagamento</dt>
          <dd className="text-right font-bold text-[#173f62]">{describePayment(subscription.payment)}</dd>
        </div>
        <div className="flex justify-between gap-4 py-3">
          <dt className="text-[#5b748b]">Próxima cobrança</dt>
          <dd className="text-right font-bold text-[#173f62]">{formatFullDate(new Date(subscription.renewsAt))}</dd>
        </div>
      </dl>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link to="/agenda" state={resumeSlot ? { resumeSlot } : undefined} className={primaryButton}>
          <LuCalendarPlus size={18} aria-hidden="true" />
          {resumeSlot ? 'Continuar agendamento' : 'Agendar atendimento'}
        </Link>
        <Link to="/conta" className={secondaryButton}>
          Ver minha conta
        </Link>
      </div>
    </Card>
  )
}
