import {
  LuBadgeCheck,
  LuCirclePlay,
  LuEyeOff,
  LuLockKeyhole,
  LuRepeat,
  LuShieldCheck,
  LuShirt,
  LuStethoscope,
} from 'react-icons/lu'

export const NAV_LINKS = [
  { label: 'Minha área', href: '#area' },
  { label: 'Equipe', href: '#equipe' },
  { label: 'Planos', href: '#planos' },
  { label: 'Sobre nós', href: '#sobre' },
]

export const MOBILE_NAV_LINKS = [
  { label: 'Equipe', href: '#equipe' },
  { label: 'Planos', href: '#planos' },
  { label: 'Sobre nós', href: '#sobre' },
]

// Cidades e FAQ ficam em publicInfo.js (sem dependências) porque a IA do suporte também os lê.
export { CITIES, FAQ_ITEMS } from './publicInfo'

export const WEEKDAYS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']

// Seção "Nossa equipe": destaques da equipe e do Kit de Proteção (câmera corporal).
// O texto do Kit segue o Termo de Autorização de Uso de Imagem, Voz e Monitoramento (features/subscription/terms.js).
export const TEAM_HIGHLIGHTS = [
  { icon: LuStethoscope, title: 'Especialistas em saúde' },
  { icon: LuBadgeCheck, title: 'Profissionais verificados' },
  { icon: LuShirt, title: 'Uniforme com identificação CUIDA+' },
  { icon: LuRepeat, title: 'Equipe sempre descansada' },
]

export const PROTECTION_KIT_POINTS = [
  { icon: LuShieldCheck, title: 'Mais segurança', description: 'Para o idoso e o profissional.' },
  { icon: LuCirclePlay, title: 'Acompanhe ao vivo', description: 'Link para quem você confia.' },
  { icon: LuEyeOff, title: 'Privacidade', description: 'Não grava banho nem higiene.' },
  { icon: LuLockKeyhole, title: 'Protegido pela LGPD', description: 'Gravações só com pedido formal.' },
]

export const ESSENCE_VALUES = [
  'Escuta sem pressa',
  'Rotinas com significado',
  'Parceria com a família',
  'Presença com respeito',
]

// `color` guarda as classes Tailwind do avatar com as iniciais.
export const CAREGIVERS = [
  {
    id: 'maria',
    name: 'Maria Silva',
    role: 'Nutricionista',
    rating: '4,9',
    reviews: 42,
    available: 'Disponível hoje',
    initials: 'MS',
    color: 'bg-[#dff1ff] text-[#1f5e8d]',
  },
  {
    id: 'joao',
    name: 'João Fernandes',
    role: 'Enfermeiro',
    rating: '4,8',
    reviews: 31,
    available: 'Disponível amanhã',
    initials: 'JF',
    color: 'bg-[#e8f5ff] text-[#245a82]',
  },
  {
    id: 'ana',
    name: 'Ana Costa',
    role: 'Médica geriatra',
    rating: '5,0',
    reviews: 18,
    available: 'Disponível hoje',
    initials: 'AC',
    color: 'bg-[#d9edff] text-[#173f62]',
  },
]

export const INITIAL_CHAT_MESSAGES = [
  { from: 'caregiver', text: 'Olá! Sou a Maria, nutricionista. Como posso ajudar vocês hoje?' },
  { from: 'family', text: 'Oi, Maria! Gostaria de confirmar o atendimento para minha mãe.' },
]

export const CAREGIVER_AUTO_REPLY = 'Recebi sua mensagem. Vou acompanhar tudo com carinho.'
