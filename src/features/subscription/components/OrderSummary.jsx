import { LuCalendarCheck, LuRepeat, LuShieldCheck, LuUsers } from 'react-icons/lu'
import { Card } from '@/components/ui/Card'
import { getCaregiver } from '@/mocks/caregivers'
import { formatRelativeDay, fromISODate } from '@/utils/date'
import { getPlanIcon } from '../planIcons'
import { formatPrice, getMonthlyCharge, getPlanProfessionLabels } from '../plans'

export function OrderSummary({ plan, currentPlan, resumeSlot }) {
  const Icon = getPlanIcon(plan.id)
  const amount = getMonthlyCharge(plan)
  const caregiver = resumeSlot && getCaregiver(resumeSlot.caregiverId)

  return (
    <Card aria-labelledby="resumo-pedido" className="sm:p-7">
      <p id="resumo-pedido" className="section-kicker">
        RESUMO
      </p>
      <div className="mt-4 flex items-center gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#e5f3ff] text-[#1f5e8d]">
          <Icon size={24} aria-hidden="true" />
        </span>
        <div>
          <p className="font-display text-2xl font-semibold text-[#12395a]">{plan.name}</p>
          <p className="font-bold text-[#5b748b]">{plan.tagline}</p>
        </div>
      </div>

      {currentPlan && (
        <p className="mt-5 flex items-start gap-3 rounded-2xl bg-[#f1f7fc] p-4 text-sm leading-relaxed text-[#34566f]">
          <LuRepeat size={18} className="mt-0.5 shrink-0 text-[#2d7bbf]" aria-hidden="true" />
          <span>
            Você vai trocar o <strong>{currentPlan.name}</strong> pelo <strong>{plan.name}</strong>. A troca vale a
            partir de hoje.
          </span>
        </p>
      )}

      <dl className="mt-6 divide-y border-y text-[#34566f]">
        <div className="flex justify-between gap-4 py-3">
          <dt>Mensalidade</dt>
          <dd className="font-bold text-[#173f62]">{formatPrice(amount)}/mês</dd>
        </div>
        <div className="flex justify-between gap-4 py-3">
          <dt>Cobrança</dt>
          <dd className="font-bold text-[#173f62]">Mensal, até cancelar</dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 py-4">
          <dt className="font-extrabold text-[#12395a]">Total hoje</dt>
          <dd className="font-display text-3xl font-semibold text-[#12395a]">{formatPrice(amount)}</dd>
        </div>
      </dl>

      <div className="mt-5">
        <p className="flex items-center gap-2 text-sm font-extrabold text-[#173f62]">
          <LuUsers size={17} className="text-[#2d7bbf]" aria-hidden="true" />
          Profissionais inclusos
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-[#4d6980]">{getPlanProfessionLabels(plan).join(', ')}.</p>
      </div>

      {caregiver && (
        <p className="mt-5 flex items-start gap-3 rounded-2xl bg-[#e5f3ff] p-4 text-sm leading-relaxed text-[#245a82]">
          <LuCalendarCheck size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>
            Depois do pagamento, você volta para confirmar o horário com <strong>{caregiver.name}</strong>,{' '}
            {formatRelativeDay(fromISODate(resumeSlot.date)).toLowerCase()} às {resumeSlot.time}.
          </span>
        </p>
      )}

      <p className="mt-5 flex items-center gap-2 text-sm font-bold text-[#a3640c]">
        <LuShieldCheck size={17} aria-hidden="true" />
        Ambiente de simulação: nada é cobrado de verdade.
      </p>
    </Card>
  )
}
