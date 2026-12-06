import { useMemo, useState } from 'react'
import { LuSearchX } from 'react-icons/lu'
import { toast } from 'sonner'
import { PageHeader } from '@/components/ui/PageHeader'
import { CAREGIVERS, getCaregiver } from '@/mocks/caregivers'
import { formatLongDate, formatRelativeDay, fromISODate, getNextDays, toISODate } from '@/utils/date'
import { getAvailableSlots } from '../availability'
import { filterCaregivers } from '../caregiverFilters'
import { CaregiverFilters } from '../components/CaregiverFilters'
import { CaregiverSlotsCard } from '../components/CaregiverSlotsCard'
import { ConfirmBookingDialog } from '../components/ConfirmBookingDialog'
import { DayPicker } from '../components/DayPicker'
import { MyBookings } from '../components/MyBookings'
import { useBookings } from '../hooks/useBookings'

const DAYS_AHEAD = 30

export function AgendaPage() {
  const days = useMemo(() => getNextDays(DAYS_AHEAD), [])
  const { bookings, upcoming, book, cancel } = useBookings()
  // Abre no primeiro dia com alguém livre (à noite, por exemplo, hoje já não tem horários).
  const [dayIndex, setDayIndex] = useState(() =>
    Math.max(
      0,
      days.findIndex((day) => CAREGIVERS.some((caregiver) => getAvailableSlots(caregiver, day, bookings).length > 0)),
    ),
  )
  const [query, setQuery] = useState('')
  const [profession, setProfession] = useState('')
  const [city, setCity] = useState('')
  const [pendingSlot, setPendingSlot] = useState(null)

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

  const confirmBooking = ({ caregiver, date, time }) => {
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
                  onPickSlot={(pickedCaregiver, time) => setPendingSlot({ caregiver: pickedCaregiver, date: selectedDay, time })}
                />
              ))}
            </ul>
          )}
        </section>

        <aside className="xl:sticky xl:top-8">
          <MyBookings bookings={upcoming} onCancel={cancelBooking} />
        </aside>
      </div>

      <ConfirmBookingDialog slot={pendingSlot} onConfirm={confirmBooking} onClose={() => setPendingSlot(null)} />
    </>
  )
}
