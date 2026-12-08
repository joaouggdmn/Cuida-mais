import { LuClock, LuMoon, LuStethoscope, LuSun } from 'react-icons/lu'

const PLAN_ICONS = {
  essencial: LuStethoscope,
  'cuidado-diario': LuSun,
  presenca: LuMoon,
  integral: LuClock,
}

export function getPlanIcon(planId) {
  return PLAN_ICONS[planId] ?? LuStethoscope
}
