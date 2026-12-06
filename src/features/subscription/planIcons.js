import { LuClock, LuHeartHandshake, LuMoon, LuStethoscope, LuSun } from 'react-icons/lu'

const PLAN_ICONS = {
  essencial: LuHeartHandshake,
  'cuidado-diario': LuSun,
  presenca: LuMoon,
  integral: LuClock,
  multidisciplinar: LuStethoscope,
}

export function getPlanIcon(planId) {
  return PLAN_ICONS[planId] ?? LuHeartHandshake
}
