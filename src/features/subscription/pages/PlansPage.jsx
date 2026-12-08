import { LuCalendarCheck, LuLifeBuoy } from 'react-icons/lu'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { PageHeader } from '@/components/ui/PageHeader'
import { getCaregiver } from '@/mocks/caregivers'
import { formatRelativeDay, fromISODate } from '@/utils/date'
import { PlanCard, planActionClass } from '../components/PlanCard'
import { PlanNotes } from '../components/PlanNotes'
import { useSubscription } from '../hooks/useSubscription'
import { getEntryPlanFor, getProfessionLabel, planIncludesProfession, PLANS } from '../plans'

export function PlansPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const { plan: currentPlan, hasActivePlan } = useSubscription()
  // Horário escolhido na agenda antes de assinar; segue até o pagamento e volta para a agenda.
  const resumeSlot = location.state?.resumeSlot ?? null
  const resumeCaregiver = resumeSlot && getCaregiver(resumeSlot.caregiverId)
  const recommendedPlan = resumeCaregiver ? getEntryPlanFor(resumeCaregiver.profession) : null

  const subscribe = (plan) => {
    navigate(`/planos/${plan.id}/assinar`, { state: resumeSlot ? { resumeSlot } : undefined })
  }

  return (
    <>
      <PageHeader
        kicker="PLANOS DE CUIDADO"
        title={hasActivePlan ? 'Seu plano' : 'Escolha o seu plano'}
        description={
          hasActivePlan
            ? `Hoje você tem o plano ${currentPlan.name}. Para trocar, escolha outro abaixo.`
            : 'Cada plano inclui os profissionais dos planos anteriores. Com um plano ativo, você agenda os profissionais dele e conversa com quem agendou.'
        }
      />

      {resumeCaregiver && (
        <p className="mt-8 flex items-start gap-3 rounded-2xl border border-[#b9d9f3] bg-[#e5f3ff] p-5 leading-relaxed text-[#245a82]">
          <LuCalendarCheck size={20} className="mt-0.5 shrink-0 text-[#2d7bbf]" aria-hidden="true" />
          <span>
            Escolha um plano para confirmar seu horário com <strong className="text-[#12395a]">{resumeCaregiver.name}</strong>{' '}
            ({getProfessionLabel(resumeCaregiver.profession)}),{' '}
            {formatRelativeDay(fromISODate(resumeSlot.date)).toLowerCase()} às {resumeSlot.time}.
            {recommendedPlan && (
              <>
                {' '}
                Esse profissional está disponível a partir do plano{' '}
                <strong className="text-[#12395a]">{recommendedPlan.name}</strong>.
              </>
            )}
          </span>
        </p>
      )}

      <ul className="mt-10 grid gap-6 lg:grid-cols-2">
        {PLANS.map((plan) => {
          const current = hasActivePlan && currentPlan.id === plan.id
          const recommended = recommendedPlan?.id === plan.id && !current
          const missesSlot = resumeCaregiver && !planIncludesProfession(plan, resumeCaregiver.profession)
          return (
            <li key={plan.id} className="flex">
              <PlanCard
                plan={plan}
                highlighted={recommended}
                badge={
                  current
                    ? { label: 'Seu plano atual', tone: 'current' }
                    : recommended
                      ? { label: 'Recomendado para este horário', tone: 'recommended' }
                      : undefined
                }
                action={({ dark }) => (
                  <>
                    {missesSlot && (
                      <p className={`mb-3 text-center text-sm font-bold ${dark ? 'text-[#b9d9f3]' : 'text-[#a3640c]'}`}>
                        Não inclui {getProfessionLabel(resumeCaregiver.profession)}.
                      </p>
                    )}
                    {current ? (
                      <p
                        className={`min-h-12 rounded-full px-6 py-3 text-center font-extrabold ${
                          dark ? 'bg-white/10 text-[#d7e7f5]' : 'bg-[#f1f7fc] text-[#5b748b]'
                        }`}
                      >
                        Plano ativo
                      </p>
                    ) : (
                      <button type="button" onClick={() => subscribe(plan)} className={planActionClass(dark)}>
                        {hasActivePlan ? `Trocar para o ${plan.name}` : `Assinar o ${plan.name}`}
                      </button>
                    )}
                  </>
                )}
              />
            </li>
          )
        })}
      </ul>

      <PlanNotes className="mt-12" />

      <p className="mt-12 flex flex-wrap items-center justify-center gap-2 text-center text-[#5b748b]">
        <LuLifeBuoy size={18} className="text-[#2d7bbf]" aria-hidden="true" />
        Ficou em dúvida sobre qual escolher?
        <Link to="/suporte" className="font-extrabold text-[#2d7bbf] underline-offset-4 hover:underline">
          Fale com a gente
        </Link>
      </p>
    </>
  )
}
