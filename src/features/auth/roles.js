import { LuUserRound, LuUsers } from 'react-icons/lu'

// Só quem procura cuidado se cadastra. Os profissionais são funcionários do CUIDA+ e não criam conta pelo site.
export const ROLES = [
  {
    value: 'elder',
    name: 'Idoso',
    label: 'Sou idoso',
    description: 'Quero escolher como ser apoiado no meu dia a dia.',
    icon: LuUserRound,
  },
  {
    value: 'family',
    name: 'Familiar',
    label: 'Sou familiar',
    description: 'Quero encontrar e acompanhar o cuidado de quem eu amo.',
    icon: LuUsers,
  },
]

/** Perfis que procuram cuidado: acessam agenda, chat e planos. */
export const CARE_SEEKER_ROLES = ['elder', 'family']

export function getRole(value) {
  return ROLES.find((role) => role.value === value) ?? null
}
