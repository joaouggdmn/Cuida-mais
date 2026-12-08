import { getPlanProfessions, getProfessionLabel } from '@/features/subscription/plans'

/** Texto sem acentos e em minúsculas, para "icara" achar "Içara" e "lucia" achar "Lúcia". */
function normalize(text) {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()
}

/**
 * Profissionais que batem com a busca e com os filtros de profissão e cidade.
 * A busca olha nome, profissão, título e cidade; com várias palavras ("fisio içara"), todas precisam aparecer.
 */
export function filterCaregivers(caregivers, { query = '', profession = '', city = '' }) {
  const terms = normalize(query).split(/\s+/).filter(Boolean)

  return caregivers.filter((caregiver) => {
    if (profession && caregiver.profession !== profession) return false
    if (city && caregiver.city !== city) return false
    if (terms.length === 0) return true
    const searchable = normalize(
      [caregiver.name, getProfessionLabel(caregiver.profession), caregiver.role, caregiver.city].join(' '),
    )
    return terms.every((term) => searchable.includes(term))
  })
}

/**
 * Profissionais que a pessoa vê na agenda. Com plano ativo, só os das profissões incluídas no plano;
 * sem plano, todos (para conhecer, e o convite para assinar indica o plano de cada um).
 */
export function getVisibleCaregivers(caregivers, { hasActivePlan, plan }) {
  if (!hasActivePlan) return caregivers
  const allowed = getPlanProfessions(plan)
  return caregivers.filter(({ profession }) => allowed.includes(profession))
}
