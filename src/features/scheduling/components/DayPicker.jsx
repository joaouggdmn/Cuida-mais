import { useEffect, useRef, useState } from 'react'
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu'
import { formatMonthRange, formatShortMonth, formatWeekday, isSameDay } from '@/utils/date'

/** Distância entre o início de um dia e o do seguinte (largura do cartão + espaço entre eles). */
function getStep(track) {
  const [first, second] = track.children
  if (!first) return 0
  return second ? second.offsetLeft - first.offsetLeft : first.offsetWidth
}

/** Quantos dias inteiros cabem na área visível do trilho (7 no desktop, uns 3 no celular). */
function getPerPage(track, step) {
  if (!step) return 1
  const style = getComputedStyle(track)
  const inner = track.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
  const gap = parseFloat(style.columnGap) || 0
  return Math.max(1, Math.floor((inner + gap) / step + 0.01))
}

/** Carrossel com os próximos dias (7 por vez no desktop); embaixo de cada um, quantos profissionais estão livres. */
export function DayPicker({ days, selectedIndex, onSelect, freeCountByDay }) {
  const today = new Date()
  const trackRef = useRef(null)
  const [view, setView] = useState({ first: 0, last: Math.min(6, days.length - 1), canPrev: false, canNext: true })

  // Lê a posição do trilho: quais dias estão à vista e se ainda há dias para cada lado.
  const measure = () => {
    const track = trackRef.current
    if (!track) return
    const step = getStep(track)
    const perPage = getPerPage(track, step)
    const first = Math.min(step ? Math.round(track.scrollLeft / step) : 0, days.length - 1)
    const next = {
      first,
      last: Math.min(first + perPage - 1, days.length - 1),
      canPrev: track.scrollLeft > 1,
      canNext: track.scrollLeft + track.clientWidth < track.scrollWidth - 1,
    }
    setView((prev) =>
      prev.first === next.first && prev.last === next.last && prev.canPrev === next.canPrev && prev.canNext === next.canNext
        ? prev
        : next,
    )
  }

  // Ao abrir, garante que o dia já selecionado esteja à vista; e remede quando a janela muda de tamanho.
  useEffect(() => {
    const track = trackRef.current
    const step = getStep(track)
    const perPage = getPerPage(track, step)
    if (selectedIndex >= perPage) {
      track.scrollTo({ left: Math.floor(selectedIndex / perPage) * perPage * step, behavior: 'instant' })
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
    // Só no mount: depois disso quem move o trilho é o usuário.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const page = (direction) => {
    const track = trackRef.current
    const step = getStep(track)
    track.scrollBy({ left: direction * getPerPage(track, step) * step, behavior: 'smooth' })
  }

  const arrowClassName =
    'flex h-10 w-10 items-center justify-center rounded-full border bg-white text-[#245a82] transition hover:bg-[#e5f3ff] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white'

  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-4">
        <p className="text-sm font-extrabold text-[#245a82]" aria-live="polite">
          {formatMonthRange(days[view.first], days[view.last])}
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => page(-1)} disabled={!view.canPrev} aria-label="Dias anteriores" className={arrowClassName}>
            <LuChevronLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => page(1)} disabled={!view.canNext} aria-label="Próximos dias" className={arrowClassName}>
            <LuChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      <ul
        ref={trackRef}
        onScroll={measure}
        aria-label="Escolha o dia"
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-2 overflow-x-auto scroll-smooth px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:scroll-px-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {days.map((day, index) => {
          const selected = index === selectedIndex
          const freeCount = freeCountByDay[index]
          return (
            <li key={day.toISOString()} className="shrink-0 snap-start sm:w-[calc((100%-3rem)/7)]">
              <button
                type="button"
                onClick={() => onSelect(index)}
                aria-pressed={selected}
                className={`flex w-[5.5rem] flex-col items-center rounded-2xl border px-2 py-3 transition sm:w-full ${
                  selected
                    ? 'border-[#123f66] bg-[#123f66] text-white shadow-md'
                    : 'bg-white text-[#245a82] hover:bg-[#e5f3ff]'
                }`}
              >
                <span className={`text-xs font-extrabold uppercase tracking-[0.08em] ${selected ? 'text-[#b9d9f3]' : 'text-[#7190a8]'}`}>
                  {isSameDay(day, today) ? 'Hoje' : formatWeekday(day)}
                </span>
                <span className="font-display mt-1 text-2xl font-semibold">{day.getDate()}</span>
                <span className={`mt-0.5 text-xs ${selected ? 'text-[#d7e7f5]' : 'text-[#5b748b]'}`}>
                  {formatShortMonth(day)}
                </span>
                <span
                  className={`mt-2 rounded-full px-2 py-0.5 text-[0.7rem] font-bold ${
                    selected ? 'bg-white/15 text-white' : freeCount > 0 ? 'bg-[#e5f3ff] text-[#1f5e8d]' : 'bg-[#f1f5f9] text-[#7890a4]'
                  }`}
                >
                  {freeCount > 0 ? `${freeCount} livre${freeCount > 1 ? 's' : ''}` : 'Sem vagas'}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
