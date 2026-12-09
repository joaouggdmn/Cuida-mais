import { useNavigate } from 'react-router-dom'
import { SimulationNote } from '@/components/ui/SimulationNote'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { LiveVisitCard } from '@/features/monitoring/components/LiveVisitCard'
import { useLiveBookings } from '@/features/monitoring/hooks/useLiveBookings'
import { createDemoToken, getWatchPath } from '@/features/monitoring/session'
import { useBookings } from '@/features/scheduling/hooks/useBookings'
import { hasVisitEnded } from '@/features/scheduling/visit'
import { useSubscription } from '@/features/subscription/hooks/useSubscription'
import { formatLongDate } from '@/utils/date'
import { getFirstName } from '@/utils/name'
import { AvailableTodayCard } from '../components/AvailableTodayCard'
import { CaregiverHome } from '../components/CaregiverHome'
import { NextBookingCard } from '../components/NextBookingCard'
import { PlansBanner } from '../components/PlansBanner'
import { RecentMessagesCard } from '../components/RecentMessagesCard'
import { SupportCard } from '../components/SupportCard'
import { HOME_GREETING } from '../content'

export function HomePage() {
  const { user } = useAuth()
  if (user.role === 'caregiver') return <CaregiverHome />
  return <CareSeekerHome />
}

/** Início do idoso e do familiar: resumo da agenda, do chat, dos planos e do suporte. */
function CareSeekerHome() {
  const { user } = useAuth()
  const { bookings, upcoming } = useBookings()
  const { hasActivePlan } = useSubscription()
  const { now, live } = useLiveBookings(upcoming)
  // A visita com a câmera ligada fica no destaque "ao vivo"; o card de próximo atendimento mostra as seguintes.
  const next = upcoming.filter((booking) => !live.includes(booking) && !hasVisitEnded(booking, now))
  const greeting = HOME_GREETING[user.role] ?? HOME_GREETING.family

  return (
    <>
      <header>
        <p className="section-kicker">{greeting.kicker}</p>
        <h1 className="font-display mt-3 text-4xl font-semibold tracking-[-0.045em] text-[#12395a] sm:text-5xl">
          Olá, {getFirstName(user.name)}.
        </h1>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[#5b748b]">
          <span className="font-bold text-[#245a82]">{formatLongDate(new Date())}.</span> {greeting.description}
        </p>
      </header>

      {live.length > 0 && (
        <div className="mt-10 space-y-6">
          {live.map((booking) => (
            <LiveVisitCard key={booking.id} booking={booking} now={now} />
          ))}
        </div>
      )}

      <div className={`${live.length > 0 ? 'mt-6' : 'mt-10'} grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]`}>
        <NextBookingCard bookings={next} canChat={hasActivePlan} />
        <RecentMessagesCard />
        <div className="lg:col-span-2">
          <AvailableTodayCard bookings={bookings} />
        </div>
        <PlansBanner />
        <SupportCard />
      </div>

      {live.length === 0 && <LiveDemoNote />}
    </>
  )
}

/** Atalho da fase de testes: abre uma visita de demonstração ao vivo sem esperar o horário de um agendamento. */
function LiveDemoNote() {
  const navigate = useNavigate()

  return (
    <SimulationNote className="mt-8">
      Quer ver como funciona o acompanhamento ao vivo? 15 minutos antes de cada visita, a câmera do profissional liga
      e aparece aqui um link para você mandar a alguém de confiança.{' '}
      <button
        type="button"
        onClick={() => navigate(getWatchPath(createDemoToken()))}
        className="font-extrabold text-[#8a560b] underline underline-offset-2 hover:text-[#6b4208]"
      >
        Ver uma visita de demonstração
      </button>
    </SimulationNote>
  )
}
