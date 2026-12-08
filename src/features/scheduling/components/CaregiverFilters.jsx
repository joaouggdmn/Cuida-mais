import { useId } from 'react'
import { LuSearch, LuX } from 'react-icons/lu'
import { inputClassName } from '@/components/ui/TextField'
import { CAREGIVER_CITIES } from '@/mocks/caregivers'

const labelClassName = 'block text-sm font-extrabold text-[#245a82]'

/**
 * Busca por nome, profissão ou cidade, e os filtros de profissão e cidade da agenda.
 * `professions` = [{ id, label }]: só as profissões que a pessoa pode ver (as do plano dela).
 */
export function CaregiverFilters({
  query,
  profession,
  city,
  professions,
  onQueryChange,
  onProfessionChange,
  onCityChange,
}) {
  const searchId = useId()

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)]">
      <div className="col-span-2 xl:col-span-1">
        <label htmlFor={searchId} className={labelClassName}>
          Buscar
        </label>
        <div className="relative mt-2">
          <LuSearch
            size={20}
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-[#7190a8]"
            aria-hidden="true"
          />
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Nome, profissão ou cidade"
            autoComplete="off"
            className={`${inputClassName} pl-11 pr-12 [&::-webkit-search-cancel-button]:appearance-none`}
          />
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange('')}
              aria-label="Limpar busca"
              className="absolute top-1/2 right-1.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-[#5b748b] transition hover:bg-[#e5f3ff] hover:text-[#1f5e8d]"
            >
              <LuX size={18} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <label className={labelClassName}>
        Profissão
        <select
          value={profession}
          onChange={(event) => onProfessionChange(event.target.value)}
          className={`${inputClassName} mt-2`}
        >
          <option value="">Todas</option>
          {professions.map(({ id, label }) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <label className={labelClassName}>
        Cidade
        <select value={city} onChange={(event) => onCityChange(event.target.value)} className={`${inputClassName} mt-2`}>
          <option value="">Todas</option>
          {CAREGIVER_CITIES.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>
    </div>
  )
}
