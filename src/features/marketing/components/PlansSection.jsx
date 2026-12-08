import { useState } from 'react'
import { LuArrowRight } from 'react-icons/lu'
import { PlanCard, planActionClass } from '@/features/subscription/components/PlanCard'
import { PlanNotes } from '@/features/subscription/components/PlanNotes'
import { PLANS } from '@/features/subscription/plans'
import { LoginPromptDialog } from './LoginPromptDialog'

/** Planos na landing pública: o visitante conhece os planos e, ao escolher um, é convidado a entrar ou criar conta. */
export function PlansSection() {
  const [loginPrompt, setLoginPrompt] = useState(null)

  const choose = (plan) =>
    setLoginPrompt({
      title: `Assine o plano ${plan.name}`,
      description:
        'Entre na sua conta ou crie uma em poucos minutos. Depois, é só tocar em Planos e assinar o ' +
        `${plan.name} para agendar os profissionais incluídos nele.`,
    })

  return (
    <section id="planos" className="bg-[#f3f8fc] py-20 sm:py-28">
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="section-kicker">PLANOS DE CUIDADO</p>
            <h2 className="font-display mt-4 max-w-lg text-4xl font-semibold leading-[1.02] tracking-[-0.045em] text-[#12395a] sm:text-5xl">
              Um plano para cada momento.
            </h2>
          </div>
          <p className="max-w-xl text-lg leading-relaxed text-[#5b748b]">
            Do acompanhamento preventivo à assistência 24 horas. Cada plano inclui todos os profissionais dos
            planos anteriores, e você agenda os especialistas do seu plano direto pelo aplicativo.
          </p>
        </div>

        <ul className="mt-12 grid gap-6 lg:grid-cols-2">
          {PLANS.map((plan) => (
            <li key={plan.id} className="flex">
              <PlanCard
                plan={plan}
                action={({ dark }) => (
                  <button type="button" onClick={() => choose(plan)} className={`${planActionClass(dark)} gap-2`}>
                    Quero o plano {plan.name}
                    <LuArrowRight size={18} aria-hidden="true" />
                  </button>
                )}
              />
            </li>
          ))}
        </ul>

        <PlanNotes className="mt-14" />
      </div>

      <LoginPromptDialog prompt={loginPrompt} onClose={() => setLoginPrompt(null)} />
    </section>
  )
}
