import { useState } from 'react'
import { LuRepeat, LuSparkles } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { Card } from '@/components/ui/Card'
import { formatFullDate, formatShortDate } from '@/utils/date'
import { useSubscription } from '../hooks/useSubscription'
import { describePayment } from '../payment/paymentMethods'
import { formatPrice, getPlan, getPlanProfessionLabels } from '../plans'
import { CancelPlanDialog } from './CancelPlanDialog'

/** Card "Meu plano" da página Conta: plano ativo com trocar e cancelar, ou convite para assinar. */
export function MyPlanCard() {
  const { subscription, plan, hasActivePlan, cancel } = useSubscription()
  const [confirmingCancel, setConfirmingCancel] = useState(false)

  const cancelPlan = () => {
    cancel()
    toast('Plano cancelado', { description: 'Você pode assinar de novo quando quiser.' })
  }

  if (!hasActivePlan) {
    const canceledPlan = subscription?.status === 'canceled' ? getPlan(subscription.planId) : null
    return (
      <Card aria-labelledby="meu-plano">
        <p className="section-kicker">MEU PLANO</p>
        <h2 id="meu-plano" className="font-display mt-2 text-2xl font-semibold text-[#12395a]">
          Nenhum plano ativo
        </h2>
        {canceledPlan && (
          <p className="mt-2 text-sm font-bold text-[#5b748b]">
            Plano {canceledPlan.name} cancelado em {formatShortDate(new Date(subscription.canceledAt))}.
          </p>
        )}
        <p className="mt-2 leading-relaxed text-[#5b748b]">
          Com um plano, você agenda atendimentos com os profissionais dele e conversa com quem agendou.
        </p>
        <Link
          to="/planos"
          className="mt-5 flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#2d7bbf] px-5 font-extrabold text-white transition hover:bg-[#236596]"
        >
          <LuSparkles size={18} aria-hidden="true" />
          Ver planos
        </Link>
      </Card>
    )
  }

  const details = [
    { label: 'Mensalidade', value: `${formatPrice(subscription.price)}/mês` },
    { label: 'Pagamento', value: describePayment(subscription.payment) },
    { label: 'Desde', value: formatFullDate(new Date(subscription.startedAt)) },
    { label: 'Próxima cobrança', value: formatShortDate(new Date(subscription.renewsAt)) },
    subscription.termsAcceptance && {
      label: 'Termos aceitos',
      value: formatShortDate(new Date(subscription.termsAcceptance.acceptedAt)),
    },
  ].filter(Boolean)

  return (
    <Card aria-labelledby="meu-plano">
      <div className="flex items-start justify-between gap-3">
        <p className="section-kicker">MEU PLANO</p>
        <span className="rounded-full bg-[#dff3f0] px-3 py-1 text-xs font-extrabold text-[#1d6f66]">Ativo</span>
      </div>
      <h2 id="meu-plano" className="font-display mt-2 text-2xl font-semibold text-[#12395a]">
        {plan.name}
      </h2>
      <p className="font-bold text-[#5b748b]">{plan.tagline}</p>

      <dl className="mt-5 divide-y border-y">
        {details.map(({ label, value }) => (
          <div key={label} className="flex justify-between gap-4 py-3 text-sm">
            <dt className="text-[#5b748b]">{label}</dt>
            <dd className="text-right font-bold text-[#173f62]">{value}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-4 text-sm font-extrabold text-[#173f62]">Profissionais para agendar</p>
      <p className="mt-1 text-sm leading-relaxed text-[#4d6980]">{getPlanProfessionLabels(plan).join(', ')}.</p>

      <Link
        to="/planos"
        className="mt-5 flex min-h-12 items-center justify-center gap-2 rounded-full border bg-white px-5 font-extrabold text-[#1f5e8d] transition hover:bg-[#e5f3ff]"
      >
        <LuRepeat size={18} aria-hidden="true" />
        Trocar de plano
      </Link>
      <button
        type="button"
        onClick={() => setConfirmingCancel(true)}
        className="mt-2 flex min-h-12 w-full items-center justify-center rounded-full px-5 font-extrabold text-[#b83c2d] transition hover:bg-[#fdf0ee]"
      >
        Cancelar plano
      </button>

      <CancelPlanDialog
        open={confirmingCancel}
        plan={plan}
        onConfirm={cancelPlan}
        onClose={() => setConfirmingCancel(false)}
      />
    </Card>
  )
}
