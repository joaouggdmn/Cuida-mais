import { getProfessionLabel } from '@/features/subscription/plans'

// Profissionais fictícios da área logada, só para testes visuais até a API existir.
// Todos são profissionais especializados; o plano assinado define quais o idoso pode agendar.
// `availability` usa o dia da semana (0 = domingo) para sempre haver horários nos próximos dias.
// `color` guarda as classes Tailwind do avatar com as iniciais.
// `role` é como o profissional se apresenta; `profession` é o id da profissão em PROFESSIONS (plans.js),
// usado no filtro da agenda e para saber em qual plano ele está incluso.
// (O nome CAREGIVERS ficou por compatibilidade: agendamentos e conversas salvos usam estes ids.)
export const CAREGIVERS = [
  {
    id: 'maria',
    name: 'Maria Silva',
    role: 'Nutricionista',
    profession: 'nutricionista',
    city: 'Criciúma',
    rating: '4,9',
    reviews: 42,
    initials: 'MS',
    color: 'bg-[#dff1ff] text-[#1f5e8d]',
    bio: 'Planos alimentares para a maturidade, com atenção à hidratação, aos remédios e ao gosto de cada um.',
    availability: {
      1: ['08:00', '10:00', '14:00', '16:00'],
      2: ['08:00', '14:00'],
      3: ['10:00', '14:00', '16:00'],
      4: ['08:00', '10:00'],
      5: ['14:00', '16:00'],
      6: ['09:00'],
    },
  },
  {
    id: 'beatriz',
    name: 'Beatriz Rocha',
    role: 'Fisioterapeuta',
    profession: 'fisioterapeuta',
    city: 'Içara',
    rating: '4,9',
    reviews: 37,
    initials: 'BR',
    color: 'bg-[#e5f3ff] text-[#2d7bbf]',
    bio: 'Exercícios em casa para manter a força, o equilíbrio e a autonomia.',
    availability: {
      1: ['08:30', '17:30'],
      2: ['08:30'],
      3: ['08:30', '17:30'],
      5: ['08:30', '17:30'],
      6: ['09:30'],
    },
  },
  {
    id: 'ana',
    name: 'Ana Costa',
    role: 'Médica geriatra',
    profession: 'geriatra',
    city: 'Criciúma',
    rating: '5,0',
    reviews: 18,
    initials: 'AC',
    color: 'bg-[#d9edff] text-[#173f62]',
    bio: 'Avaliação geriátrica completa em casa, com acompanhamento próximo da família.',
    availability: {
      2: ['15:00'],
      3: ['08:00', '10:00'],
      4: ['14:00', '16:00'],
      5: ['08:00'],
    },
  },
  {
    id: 'juliana',
    name: 'Juliana Prado',
    role: 'Instrutora de Pilates',
    profession: 'pilates',
    city: 'Criciúma',
    rating: '4,8',
    reviews: 29,
    initials: 'JP',
    color: 'bg-[#fff3d9] text-[#a3640c]',
    bio: 'Pilates adaptado para a terceira idade: postura, respiração e prevenção de quedas.',
    availability: {
      1: ['07:30', '09:30'],
      2: ['07:30'],
      4: ['07:30', '09:30', '16:30'],
      6: ['08:30'],
    },
  },
  {
    id: 'carlos',
    name: 'Carlos Souza',
    role: 'Instrutor de Hidroginástica',
    profession: 'hidroginastica',
    city: 'Siderópolis',
    rating: '4,8',
    reviews: 22,
    initials: 'CS',
    color: 'bg-[#eef3f8] text-[#34566f]',
    bio: 'Aulas na água, de baixo impacto, para fortalecer as articulações com segurança.',
    availability: {
      0: ['08:00'],
      1: ['07:00', '11:00'],
      2: ['07:00', '11:00', '15:00'],
      4: ['07:00', '11:00'],
      5: ['07:00', '15:00'],
    },
  },
  {
    id: 'fernanda',
    name: 'Fernanda Alves',
    role: 'Enfermeira · turno diurno',
    profession: 'enfermeiro',
    city: 'Içara',
    rating: '4,9',
    reviews: 33,
    initials: 'FA',
    color: 'bg-[#dff3f0] text-[#1d6f66]',
    bio: 'Curativos, medicação e sinais vitais, com registro de tudo para a família.',
    availability: {
      1: ['09:00', '13:00'],
      2: ['09:00', '13:00', '17:00'],
      3: ['13:00'],
      5: ['09:00', '13:00', '17:00'],
      6: ['08:00', '10:00'],
    },
  },
  {
    id: 'joao',
    name: 'João Fernandes',
    role: 'Enfermeiro · turno noturno',
    profession: 'enfermeiro',
    city: 'Içara',
    rating: '4,8',
    reviews: 31,
    initials: 'JF',
    color: 'bg-[#e8f5ff] text-[#245a82]',
    bio: 'Vigilância noturna, medicações da noite e apoio nas idas ao banheiro.',
    availability: {
      0: ['19:00'],
      1: ['19:00', '21:00'],
      2: ['21:00'],
      3: ['19:00', '21:00'],
      4: ['19:00'],
      5: ['21:00'],
      6: ['19:00', '21:00'],
    },
  },
  {
    id: 'lucia',
    name: 'Lúcia Martins',
    role: 'Psicóloga',
    profession: 'psicologo',
    city: 'Nova Veneza',
    rating: '4,7',
    reviews: 26,
    initials: 'LM',
    color: 'bg-[#ecebfb] text-[#4346a8]',
    bio: 'Escuta acolhedora para ansiedade, insônia e as mudanças da maturidade.',
    availability: {
      0: ['10:00', '15:00'],
      1: ['15:00', '18:00'],
      3: ['09:00', '15:00'],
      4: ['09:00', '15:00', '18:00'],
      6: ['10:00', '15:00'],
    },
  },
  {
    id: 'paula',
    name: 'Paula Mendes',
    role: 'Terapeuta ocupacional e pet terapia',
    profession: 'terapeuta',
    city: 'Criciúma',
    rating: '4,9',
    reviews: 21,
    initials: 'PM',
    color: 'bg-[#e7f1ec] text-[#2c5a49]',
    bio: 'Atividades com significado e visitas com cães terapeutas para estimular memória e afeto.',
    availability: {
      2: ['10:00', '16:00'],
      3: ['16:00'],
      4: ['10:00'],
      5: ['10:00', '16:00'],
    },
  },
  {
    id: 'rafael',
    name: 'Rafael Lima',
    role: 'Médico cardiologista',
    profession: 'cardiologista',
    city: 'Criciúma',
    rating: '5,0',
    reviews: 15,
    initials: 'RL',
    color: 'bg-[#fdeceb] text-[#9b3a2e]',
    bio: 'Acompanhamento do coração e da pressão em casa, em parceria com a equipe de enfermagem.',
    availability: {
      1: ['11:00'],
      3: ['11:00', '17:00'],
      5: ['11:00'],
    },
  },
]

export const CAREGIVER_CITIES = [...new Set(CAREGIVERS.map(({ city }) => city))].sort()

/** Profissões dos profissionais da lista, como { id, label }, em ordem alfabética. */
export function listProfessions(caregivers = CAREGIVERS) {
  return [...new Set(caregivers.map(({ profession }) => profession))]
    .map((id) => ({ id, label: getProfessionLabel(id) }))
    .sort((a, b) => a.label.localeCompare(b.label, 'pt-BR'))
}

export function getCaregiver(id) {
  return CAREGIVERS.find((caregiver) => caregiver.id === id) ?? null
}
