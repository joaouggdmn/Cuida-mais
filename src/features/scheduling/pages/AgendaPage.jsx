import { useEffect, useMemo, useRef, useState } from 'react'
import { LuSearchX, LuSparkles } from 'react-icons/lu'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { PageHeader } from '@/components/ui/PageHeader'
import { canChatWithCaregiver } from '@/features/chat/chatAccess'
import { useSubscription } from '@/features/subscription/hooks/useSubscription'
import { CAREGIVERS, getCaregiver } from '@/mocks/caregivers'
import { formatLongDate, formatRelativeDay, fromISODate, getNextDays, toISODate } from '@/utils/date'
import { getAvailableSlots } from '../availability'
import { filterCaregivers } from '../caregiverFilters'
import { CaregiverFilters } from '../components/CaregiverFilters'
import { CaregiverSlotsCard } from '../components/CaregiverSlotsCard'
import { ConfirmBookingDialog } from '../components/ConfirmBookingDialog'
import { DayPicker } from '../components/DayPicker'
import { MyBookings } from '../components/MyBookings'
import { PlanRequiredDialog } from '../components/PlanRequiredDialog'
import { useBookings } from '../hooks/useBookings'

const DAYS_AHEAD = 30

/**
 * Horário que a pessoa escolheu antes de assinar o plano ({ caregiverId, date: 'AAAA-MM-DD', time }).
 * Devolve o dia e o horário para reabrir a confirmação, ou `unavailable` se ele não estiver mais livre.
 */
function resolveResumeSlot(resumeSlot, { days, bookings, hasActivePlan }) {
  if (!resumeSlot || !hasActivePlan) return null
  const caregiver = getCaregiver(resumeSlot.caregiverId)
  const index = days.findIndex((day) => toISODate(day) === resumeSlot.date)
  if (!caregiver || index === -1 || !getAvailableSlots(caregiver, days[index], bookings).includes(resumeSlot.time)) {
    return { unavailable: true }
  }
  return { index, slot: { caregiver, date: days[index], time: resumeSlot.time } }
}

export function AgendaPage() {
  const days = useMemo(() => getNextDays(DAYS_AHEAD), [])
  const location = useLocation()
  const navigate = useNavigate()
  const { hasActivePlan } = useSubscription()
  const { bookings, upcoming, book, cancel } = useBookings()
  const [resumed] = useState(() =>
    resolveResumeSlot(location.state?.resumeSlot, { days, bookings, hasActivePlan }),
  )
  // Abre no dia do horário retomado ou no primeiro dia com alguém livre (à noite, por exemplo, hoje já não tem horários).
  const [dayIndex, setDayIndex] = useState(
    () =>
      resumed?.index ??
      Math.max(
        0,
        days.findIndex((day) => CAREGIVERS.some((caregiver) => getAvailableSlots(caregiver, day, bookings).length > 0)),
      ),
  )
  const [query, setQuery] = useState('')
  const [profession, setProfession] = useState('')
  const [city, setCity] = useState('')
  const [pendingSlot, setPendingSlot] = useState(() => resumed?.slot ?? null)
  // Horário escolhido sem plano ativo: abre o convite para assinar.
  const [blockedSlot, setBlockedSlot] = useState(null)

  // O horário retomado vale uma vez só. Limpa o estado da rota para ele não voltar ao recarregar a página.
  const resumeHandled = useRef(false)
  useEffect(() => {
    if (resumeHandled.current || !location.state?.resumeSlot) return
    resumeHandled.current = true
    if (resumed?.unavailable) {
      toast.error('Esse horário não está mais livre', { description: 'Escolha outro horário na agenda.' })
    }
    navigate(location.pathname, { replace: true, state: null })
  }, [location, navigate, resumed])

  // Os contadores "N livres" dos dias também seguem a busca e os filtros.
  const caregivers = filterCaregivers(CAREGIVERS, { query, profession, city })
  const hasFilters = Boolean(query.trim() || profession || city)

  const clearFilters = () => {
    setQuery('')
    setProfession('')
    setCity('')
  }

  const availabilityByDay = days.map((day) =>
    caregivers
      .map((caregiver) => ({ caregiver, slots: getAvailableSlots(caregiver, day, bookings) }))
      .filter(({ slots }) => slots.length > 0),
  )
  const selectedDay = days[dayIndex]
  const available = availabilityByDay[dayIndex]

  const pickSlot = (caregiver, time) => {
    const slot = { caregiver, date: selectedDay, time }
    if (hasActivePlan) setPendingSlot(slot)
    else setBlockedSlot(slot)
  }

  const goToPlans = () => {
    const { caregiver, date, time } = blockedSlot
    navigate('/planos', { state: { resumeSlot: { caregiverId: caregiver.id, date: toISODate(date), time } } })
  }

  const confirmBooking = (slot) => {
    // Regra de negócio: sem plano ativo, não agenda.
    if (!hasActivePlan) {
      setBlockedSlot(slot)
      return
    }
    const { caregiver, date, time } = slot
    book({ caregiverId: caregiver.id, date: toISODate(date), time })
    toast.success('Atendimento agendado', {
      description: `${caregiver.name} · ${formatRelativeDay(date)} às ${time}`,
    })
  }

  const cancelBooking = (booking) => {
    cancel(booking.id)
    toast('Agendamento cancelado', {
      description: `${getCaregiver(booking.caregiverId)?.name} · ${formatRelativeDay(fromISODate(booking.date))} às ${booking.time}`,
    })
  }

  return (
    <>
      <PageHeader
        kicker="AGENDA"
        title="Cuidadores disponíveis"
        description="Escolha o dia e toque em um horário livre para agendar."
      />

      {!hasActivePlan && (
        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-[#b9d9f3] bg-[#e5f3ff] p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-3 leading-relaxed text-[#245a82]">
            <LuSparkles size={20} className="mt-0.5 shrink-0 text-[#2d7bbf]" aria-hidden="true" />
            <span>
              <strong className="text-[#12395a]">Você ainda não tem um plano.</strong> Veja os cuidadores e os horários
              à vontade; para agendar, escolha um plano.
            </span>
          </p>
          <Link
            to="/planos"
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-[#2d7bbf] px-5 font-extrabold text-white transition hover:bg-[#236596]"
          >
            Ver planos
          </Link>
        </div>
      )}

      <div className="mt-8">
        <CaregiverFilters
          query={query}
          profession={profession}
          city={city}
          onQueryChange={setQuery}
          onProfessionChange={setProfession}
          onCityChange={setCity}
        />
      </div>

      <div className="mt-8">
        <DayPicker
          days={days}
          selectedIndex={dayIndex}
          onSelect={setDayIndex}
          freeCountByDay={availabilityByDay.map((list) => list.length)}
        />
      </div>

      <div className="mt-8 grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <section aria-labelledby="disponiveis-no-dia">
          <h2 id="disponiveis-no-dia" className="text-lg font-extrabold text-[#173f62]">
            {formatLongDate(selectedDay)}
          </h2>

          {available.length === 0 ? (
            <div className="mt-4 flex flex-col items-center rounded-[1.6rem] border border-dashed bg-white px-6 py-12 text-center">
              <LuSearchX size={32} className="text-[#7190a8]" aria-hidden="true" />
              <p className="font-display mt-4 text-2xl font-semibold text-[#12395a]">
                {hasFilters ? 'Ninguém encontrado neste dia.' : 'Ninguém livre neste dia.'}
              </p>
              <p className="mt-2 max-w-sm text-[#5b748b]">
                {hasFilters
                  ? 'Tente outro dia ou mude a busca e os filtros.'
                  : 'Tente outro dia. A agenda é atualizada o tempo todo.'}
              </p>
              {hasFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 inline-flex min-h-11 items-center rounded-full border bg-white px-5 text-sm font-extrabold text-[#1f5e8d] transition hover:bg-[#e5f3ff]"
                >
                  Limpar filtros
                </button>
              )}
            </div>
          ) : (
            <ul className="mt-4 space-y-4">
              {available.map(({ caregiver, slots }) => (
                <CaregiverSlotsCard
                  key={caregiver.id}
                  caregiver={caregiver}
                  slots={slots}
                  canChat={canChatWithCaregiver(caregiver.id, { hasActivePlan, bookings })}
                  onPickSlot={pickSlot}
                />
              ))}
            </ul>
          )}
        </section>

        <aside className="xl:sticky xl:top-8">
          <MyBookings bookings={upcoming} canChat={hasActivePlan} onCancel={cancelBooking} />
        </aside>
      </div>

      <ConfirmBookingDialog slot={pendingSlot} onConfirm={confirmBooking} onClose={() => setPendingSlot(null)} />
      <PlanRequiredDialog slot={blockedSlot} onSeePlans={goToPlans} onClose={() => setBlockedSlot(null)} />
    </>
  )
}
