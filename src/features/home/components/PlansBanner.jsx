import { LuArrowRight, LuCircleCheck, LuSparkles } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { useSubscription } from '@/features/subscription/hooks/useSubscription'
import { describePayment } from '@/features/subscription/payment/paymentMethods'
import { CHEAPEST_PLAN, formatPrice, PLANS } from '@/features/subscription/plans'
import { formatShortDate } from '@/utils/date'

const linkClassName =
  'mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#2d7bbf] px-6 font-extrabold text-white transition hover:bg-[#236596] active:scale-[0.98]'

export function PlansBanner() {
  const { subscription, plan, hasActivePlan } = useSubscription()

  return (
    <section
      aria-labelledby="convite-planos"
      className="relative isolate overflow-hidden rounded-[1.6rem] border bg-[#e5f3ff] p-7 sm:p-8"
    >
      <div className="absolute -right-10 -top-10 -z-10 h-40 w-40 rounded-full border-[28px] border-white/70" />
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#2d7bbf]">
        {hasActivePlan ? <LuCircleCheck size={24} aria-hidden="true" /> : <LuSparkles size={24} aria-hidden="true" />}
      </span>

      {hasActivePlan ? (
        <>
          <h2 id="convite-planos" className="font-display mt-5 text-3xl font-semibold tracking-[-0.035em] text-[#12395a]">
            Plano {plan.name} ativo.
          </h2>
          <p className="mt-2 max-w-md leading-relaxed text-[#4d6980]">
            Próxima cobrança em <strong className="text-[#12395a]">{formatShortDate(new Date(subscription.renewsAt))}</strong>
            , {formatPrice(subscription.price)}/mês no {describePayment(subscription.payment)}.
          </p>
          <Link to="/conta" className={linkClassName}>
            Ver meu plano
            <LuArrowRight size={18} aria-hidden="true" />
          </Link>
        </>
      ) : (
        <>
          <h2 id="convite-planos" className="font-display mt-5 text-3xl font-semibold tracking-[-0.035em] text-[#12395a]">
            Você ainda não tem um plano.
          </h2>
          <p className="mt-2 max-w-md leading-relaxed text-[#4d6980]">
            Para agendar e conversar com os profissionais, escolha uma das {PLANS.length} opções. O {CHEAPEST_PLAN.name}{' '}
            custa <strong className="text-[#12395a]">{formatPrice(CHEAPEST_PLAN.price)}/mês</strong> e já inclui
            nutricionista e fisioterapeuta.
          </p>
          <Link to="/planos" className={linkClassName}>
            Conhecer os planos
            <LuArrowRight size={18} aria-hidden="true" />
          </Link>
        </>
      )}
    </section>
  )
}
