import { useId, useState } from 'react'
import { LuCheck, LuChevronDown, LuCircleCheck, LuRepeat, LuShieldCheck, LuUsers } from 'react-icons/lu'
import { getPlanIcon } from '../planIcons'
import { formatPrice, getPreviousPlan, getProfessionLabel, PROTECTION_KIT } from '../plans'

// Classes completas (sem montar strings) para o Tailwind encontrar cada cor.
const ACCENTS = {
  sky: {
    card: 'bg-white shadow-[0_9px_30px_rgba(24,57,90,0.06)]',
    band: 'bg-[#2d7bbf]',
    icon: 'bg-[#e5f3ff] text-[#1f5e8d]',
  },
  amber: {
    card: 'bg-white shadow-[0_9px_30px_rgba(24,57,90,0.06)]',
    band: 'bg-[#e0a23b]',
    icon: 'bg-[#fff3d9] text-[#a3640c]',
  },
  indigo: {
    card: 'bg-white shadow-[0_9px_30px_rgba(24,57,90,0.06)]',
    band: 'bg-[#5b5fc7]',
    icon: 'bg-[#ecebfb] text-[#4346a8]',
  },
  teal: {
    card: 'bg-white shadow-[0_9px_30px_rgba(24,57,90,0.06)]',
    band: 'bg-[#2a9d8f]',
    icon: 'bg-[#dff3f0] text-[#1d6f66]',
  },
  navy: {
    dark: true,
    card: 'border-[#123f66] bg-[#123f66] text-white shadow-[0_24px_50px_rgba(18,63,102,0.28)]',
    band: 'bg-[#7cc0f2]',
    icon: 'bg-white/15 text-[#b9d9f3]',
  },
}

/**
 * Card de um plano, usado na página Planos e na landing.
 * `badge` = { label, tone: 'current' | 'recommended' } mostra um selo; `action` é o botão (render prop que recebe `dark`).
 * `highlighted` destaca a borda (por exemplo, o plano recomendado para um horário escolhido na agenda).
 */
export function PlanCard({ plan, badge, highlighted = false, action }) {
  const accent = ACCENTS[plan.accent] ?? ACCENTS.sky
  const { dark } = accent
  const Icon = getPlanIcon(plan.id)
  const previousPlan = getPreviousPlan(plan)
  const muted = dark ? 'text-[#b9d9f3]' : 'text-[#5b748b]'
  const body = dark ? 'text-[#eef6fd]' : 'text-[#34566f]'
  const divider = dark ? 'border-white/15' : ''
  // No celular a lista de benefícios começa fechada, para o card não ficar comprido demais.
  const [showFeatures, setShowFeatures] = useState(false)
  const featuresId = useId()

  return (
    <article
      aria-labelledby={`plano-${plan.id}`}
      className={`relative flex w-full flex-col overflow-hidden rounded-[1.8rem] border p-5 pt-7 sm:p-8 sm:pt-9 ${accent.card} ${
        highlighted ? 'ring-4 ring-[#2d7bbf]/35' : ''
      }`}
    >
      <span className={`absolute inset-x-0 top-0 h-1.5 ${accent.band}`} aria-hidden="true" />

      <div className="flex items-center gap-4">
        <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${accent.icon}`}>
          <Icon size={24} aria-hidden="true" />
        </span>
        <div>
          <h3
            id={`plano-${plan.id}`}
            className={`font-display text-2xl font-semibold tracking-[-0.03em] ${dark ? '' : 'text-[#12395a]'}`}
          >
            {plan.name}
          </h3>
          <p className={`font-bold ${dark ? 'text-[#d7e7f5]' : 'text-[#5b748b]'}`}>{plan.tagline}</p>
        </div>
      </div>

      {badge && <PlanBadge {...badge} dark={dark} />}

      <p className="mt-6">
        <span className="flex flex-wrap items-baseline gap-x-1">
          <span className={`font-display text-4xl font-semibold tracking-[-0.04em] ${dark ? '' : 'text-[#12395a]'}`}>
            {formatPrice(plan.price)}
          </span>
          <span className={`font-bold ${muted}`}>/mês</span>
        </span>
      </p>

      <div className={`mt-5 rounded-2xl p-4 ${dark ? 'bg-white/10' : 'bg-[#f5f9fd]'}`}>
        <p className={`text-xs font-extrabold uppercase tracking-[0.1em] ${muted}`}>Para quem é</p>
        <p className={`mt-1.5 leading-relaxed ${body}`}>{plan.audience}</p>
      </div>

      <h4 className={`mt-7 hidden text-xs font-extrabold uppercase tracking-[0.1em] md:block ${muted}`}>
        O que oferecemos
      </h4>
      <button
        type="button"
        onClick={() => setShowFeatures((open) => !open)}
        aria-expanded={showFeatures}
        aria-controls={featuresId}
        className={`mt-5 flex min-h-12 w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left font-extrabold md:hidden ${
          dark ? 'border-white/15 text-white' : 'bg-[#fbfdff] text-[#1f5e8d]'
        }`}
      >
        <span className="flex items-center gap-2">
          <LuCheck size={17} aria-hidden="true" />
          O que oferecemos ({plan.features.length})
        </span>
        <LuChevronDown
          size={18}
          className={`shrink-0 transition-transform ${showFeatures ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      <ul id={featuresId} className={`mt-3 gap-3 md:grid ${showFeatures ? 'grid' : 'hidden'}`}>
        {plan.features.map(({ title, description }) => (
          <li key={title} className="flex items-start gap-3">
            <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${accent.icon}`}>
              <LuCheck size={15} aria-hidden="true" />
            </span>
            <span className={`leading-relaxed ${body}`}>
              <strong className={dark ? 'text-white' : 'text-[#173f62]'}>{title}:</strong> {description}
            </span>
          </li>
        ))}
      </ul>

      <p
        className={`mt-5 flex items-start gap-3 rounded-2xl p-4 ${
          dark ? 'bg-white/10 text-[#eef6fd]' : 'border border-[#b9d9f3] bg-[#e5f3ff] text-[#245a82]'
        }`}
      >
        <LuShieldCheck size={22} className={`mt-0.5 shrink-0 ${dark ? 'text-[#7cc0f2]' : 'text-[#2d7bbf]'}`} aria-hidden="true" />
        <span className="leading-relaxed">
          <strong className={dark ? 'text-white' : 'text-[#12395a]'}>{PROTECTION_KIT.title}:</strong>{' '}
          {PROTECTION_KIT.description}
        </span>
      </p>

      <div className={`mt-7 border-t pt-6 ${divider}`}>
        <h4 className={`flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.1em] ${muted}`}>
          <LuUsers size={16} aria-hidden="true" />
          Profissionais inclusos
        </h4>
        {previousPlan && (
          <p className={`mt-3 text-sm font-bold ${body}`}>
            Todos os profissionais do plano {previousPlan.name}, e mais:
          </p>
        )}
        <ul className="mt-3 flex flex-wrap gap-2">
          {plan.professionals.map(({ id, label }) => (
            <li
              key={label ?? id}
              className={`rounded-full px-3 py-1.5 text-sm font-extrabold ${
                dark ? 'bg-white/15 text-white' : 'border border-[#d6e6f3] bg-white text-[#1f5e8d]'
              }`}
            >
              {label ?? getProfessionLabel(id)}
            </li>
          ))}
        </ul>
      </div>

      <details className={`group mt-6 rounded-2xl border ${dark ? 'border-white/15' : 'bg-[#fbfdff]'}`}>
        <summary
          className={`flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-extrabold [&::-webkit-details-marker]:hidden ${
            dark ? 'text-white' : 'text-[#1f5e8d]'
          }`}
        >
          <span className="flex items-center gap-2">
            <LuRepeat size={17} aria-hidden="true" />
            Como funciona o revezamento
          </span>
          <LuChevronDown size={18} className="shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <p className={`px-4 pb-4 leading-relaxed ${body}`}>{plan.rotation}</p>
      </details>

      {action && <div className="mt-auto pt-8">{action({ dark })}</div>}
    </article>
  )
}

function PlanBadge({ label, tone, dark }) {
  const toneClass =
    tone === 'current'
      ? dark
        ? 'bg-white/15 text-white'
        : 'bg-[#dff3f0] text-[#1d6f66]'
      : dark
        ? 'bg-[#7cc0f2] text-[#0f3150]'
        : 'bg-[#2d7bbf] text-white'
  return (
    <span
      className={`mt-5 inline-flex items-center gap-1.5 self-start rounded-full px-3 py-1 text-sm font-extrabold ${toneClass}`}
    >
      <LuCircleCheck size={15} aria-hidden="true" />
      {label}
    </span>
  )
}

/** Botão padrão de ação do card (claro ou escuro, conforme o card). */
export function planActionClass(dark) {
  return `flex min-h-12 w-full items-center justify-center rounded-full px-6 font-extrabold transition active:scale-[0.98] ${
    dark
      ? 'bg-white text-[#123f66] hover:bg-[#e5f3ff]'
      : 'border bg-white text-[#1f5e8d] hover:border-[#2d7bbf] hover:bg-[#e5f3ff]'
  }`
}
