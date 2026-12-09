// Planos de cuidado do CUIDA+. Também alimentam o assistente virtual (api/_lib/supportKnowledge.js).
// `price` é a mensalidade fixa do plano, em reais.
// Os planos são cumulativos, na ordem de PLANS: cada um inclui os profissionais dos anteriores.

/** Profissões atendidas pelo CUIDA+. Todos os profissionais são especializados (não há cuidadores simples). */
export const PROFESSIONS = {
  nutricionista: 'Nutricionista',
  fisioterapeuta: 'Fisioterapeuta',
  geriatra: 'Médico(a) Geriatra',
  pilates: 'Instrutor(a) de Pilates',
  hidroginastica: 'Instrutor(a) de Hidroginástica',
  enfermeiro: 'Enfermeiro(a)',
  psicologo: 'Psicólogo(a)',
  terapeuta: 'Terapeuta (Pet Terapia / Terapia Ocupacional)',
  cardiologista: 'Médico(a) Cardiologista',
}

export function getProfessionLabel(professionId) {
  return PROFESSIONS[professionId] ?? professionId
}

export const PLANS = [
  {
    id: 'essencial',
    name: 'Essencial',
    tagline: 'Suporte básico',
    price: 1800,
    accent: 'teal',
    audience:
      'Ideal para idosos que ainda mantêm independência, mas precisam de acompanhamento preventivo de saúde, organização da rotina e suporte profissional pontual para dar tranquilidade à família.',
    features: [
      {
        title: 'Acompanhamento preventivo',
        description: 'Consultas e avaliações periódicas para manter a saúde física e alimentar em dia.',
      },
      {
        title: 'Atendimento de enfermagem',
        description:
          'Visitas programadas para cuidados técnicos, como curativos, administração de medicamentos e aferição de sinais vitais.',
      },
      {
        title: 'Organização do cuidado',
        description: 'Estruturação completa da rotina diária, horários de remédios e calendário de consultas do idoso.',
      },
      {
        title: 'Orientação familiar',
        description: 'Dicas práticas e suporte para os familiares lidarem com o dia a dia do idoso com mais segurança.',
      },
      {
        title: 'Suporte pelo aplicativo',
        description: 'Acesso total ao chat, lembretes e acompanhamento digital em tempo real.',
      },
    ],
    professionals: [{ id: 'nutricionista' }, { id: 'fisioterapeuta' }],
    rotation:
      'Conforme a sua necessidade, os profissionais são agendados de forma alternada ao longo da semana. Por exemplo, se o acompanhamento for distribuído em 5 dias da semana, cada dia vai o especialista correspondente à rotina programada do idoso.',
  },
  {
    id: 'cuidado-diario',
    name: 'Cuidado Diário',
    tagline: 'Assistência diurna',
    price: 4500,
    accent: 'amber',
    audience:
      'Pensado para famílias que trabalham fora durante o dia e precisam de um profissional especializado dedicado ao bem-estar, saúde e companhia ativa do idoso no período diurno.',
    features: [
      {
        title: 'Dedicação diurna',
        description: 'Acompanhamento durante o dia para garantir que o idoso nunca fique sozinho e tenha estímulos saudáveis.',
      },
      {
        title: 'Rotina e higiene pessoal',
        description:
          'Auxílio completo e respeitoso no banho, troca de roupas, cuidados com a pele e organização do ambiente.',
      },
      {
        title: 'Alimentação e mobilidade',
        description:
          'Apoio nas refeições seguindo a dieta recomendada, além de suporte seguro para caminhar, se exercitar e evitar quedas.',
      },
      {
        title: 'Acompanhamento externo',
        description: 'Presença junto ao idoso em consultas médicas, exames e atividades físicas orientadas.',
      },
      {
        title: 'Transparência total',
        description: 'Envio de relatórios diários e comunicação direta pelo chat do aplicativo com os familiares.',
      },
    ],
    professionals: [{ id: 'geriatra' }, { id: 'pilates' }, { id: 'hidroginastica' }],
    rotation:
      'Conforme a necessidade e a carga horária contratada, os profissionais são revezados para respeitar o descanso e a especialidade de cada um. Por exemplo, se o atendimento cobrir os 5 dias da semana, cada dia pode contar com um profissional diferente atuando na rotina diurna do idoso.',
  },
  {
    id: 'presenca',
    name: 'Presença',
    tagline: 'Acompanhamento noturno',
    price: 5500,
    accent: 'indigo',
    audience:
      'Focado na proteção, conforto emocional e vigilância durante a madrugada (período de maior risco para quedas, insônia e emergências), garantindo uma noite tranquila para o idoso e para a família.',
    features: [
      {
        title: 'Vigilância noturna',
        description: 'Profissional atento durante toda a noite para agir rapidamente em qualquer necessidade ou despertar.',
      },
      {
        title: 'Monitoramento e prevenção',
        description:
          'Acompanhamento seguro nas idas ao banheiro, controle de medicações noturnas e prevenção de acidentes.',
      },
      {
        title: 'Suporte clínico e emocional',
        description:
          'Assistência adaptada às necessidades do idoso, incluindo acolhimento para ansiedade, insônia ou demências.',
      },
      {
        title: 'Diário de bordo noturno',
        description: 'Registro detalhado de como foi o sono, a hidratação e eventuais ocorrências da madrugada.',
      },
      {
        title: 'Conexão imediata',
        description: 'Canal direto de comunicação com os familiares para avisos rápidos e tranquilidade ao acordar.',
      },
    ],
    professionals: [{ id: 'enfermeiro' }, { id: 'psicologo' }, { id: 'terapeuta' }],
    rotation:
      'Conforme a necessidade da família, os profissionais são revezados ao longo das noites para garantir atenção máxima sem sobrecarga. Por exemplo, se a contratação for para os 5 dias da semana, cada dia vai um profissional escalado para cobrir o turno noturno com segurança.',
  },
  {
    id: 'integral',
    name: 'Integral',
    tagline: 'Assistência 24 horas',
    price: 8900,
    accent: 'navy',
    audience:
      'A solução mais completa de cuidado domiciliar preventivo. Indicada para idosos que exigem atenção contínua e ininterrupta, oferecendo a segurança de uma clínica especializada no conforto do próprio lar.',
    features: [
      {
        title: 'Cobertura ininterrupta (24h)',
        description: 'Proteção e assistência total durante o dia, a noite, finais de semana e feriados.',
      },
      {
        title: 'Escala estruturada (troca a cada 12 horas)',
        description:
          'Revezamento organizado entre profissionais qualificados (escala 12x36) para que a equipe esteja sempre descansada e atenta.',
      },
      {
        title: 'Acompanhamento contínuo',
        description: 'Execução integral de todas as tarefas de higiene, alimentação, mobilidade, medicação e companhia.',
      },
      {
        title: 'Gestão completa',
        description:
          'Administração total da rotina de saúde, agendamentos e necessidades do idoso sem sobrecarregar os filhos.',
      },
      {
        title: 'Supervisão constante',
        description:
          'Monitoramento ativo da qualidade do serviço e comunicação em tempo real com toda a família pelo aplicativo.',
      },
    ],
    professionals: [
      { id: 'cardiologista' },
      { id: 'enfermeiro', label: 'Enfermeiro(a) — turno diurno' },
      { id: 'enfermeiro', label: 'Enfermeiro(a) — turno noturno' },
    ],
    rotation:
      'Conforme a sua necessidade, os profissionais são revezados para cobrir toda a semana sem desgaste. Por exemplo, se o pacote incluir cobertura nos 5 dias úteis ou na semana completa, cada dia e turno conta com um profissional diferente na escala, com troca obrigatória a cada 12 horas. Caso a família tenha preferência por um profissional específico, será assinado um acordo de ciência de carga horária, respeitando o limite de horas e o descanso obrigatório.',
  },
]

/** Mensagem mostrada abaixo dos planos (landing e página Planos). */
/** Incluso em todos os planos: câmera corporal no uniforme (ver o termo de monitoramento em terms.js). */
export const PROTECTION_KIT = {
  title: 'Kit de Proteção CUIDA+',
  description:
    'Atendimento monitorado por câmera corporal no uniforme do profissional, com acompanhamento ao vivo para quem você confia, para a segurança de todos.',
}

export const PLAN_NOTES = {
  partnership: {
    title: 'Cuidar é uma parceria',
    text: 'Nossos profissionais oferecem assistência técnica, segurança e companhia qualificada, mas não substituem o papel e o afeto da família. O CUIDA+ nasceu para apoiar a sua rotina e aproximar vocês, nunca para substituir o vínculo familiar. A presença de quem ama continua sendo o melhor remédio!',
  },
  closing: 'Mais do que cuidar, é acolher, respeitar e valorizar cada história.',
  signature: 'Equipe CUIDA+',
}

const priceFormat = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })

export function formatPrice(value) {
  return priceFormat.format(value)
}

/** O plano de menor mensalidade. */
export const CHEAPEST_PLAN = PLANS.reduce((cheapest, plan) => (plan.price < cheapest.price ? plan : cheapest))

export function getPlan(planId) {
  return PLANS.find((plan) => plan.id === planId) ?? null
}

/** O plano anterior na escada de planos (cujos profissionais este plano herda), ou null. */
export function getPreviousPlan(plan) {
  const index = PLANS.findIndex(({ id }) => id === plan.id)
  return index > 0 ? PLANS[index - 1] : null
}

/** Ids das profissões que o plano libera para agendar: as dele e as de todos os planos anteriores. */
export function getPlanProfessions(plan) {
  if (!plan) return []
  const index = PLANS.findIndex(({ id }) => id === plan.id)
  const ids = PLANS.slice(0, index + 1).flatMap(({ professionals }) => professionals.map(({ id }) => id))
  return [...new Set(ids)]
}

/** Nomes das profissões que o plano libera, para listas e resumos. */
export function getPlanProfessionLabels(plan) {
  return getPlanProfessions(plan).map(getProfessionLabel)
}

export function planIncludesProfession(plan, professionId) {
  return getPlanProfessions(plan).includes(professionId)
}

/** O plano mais barato que libera a profissão (a partir dele, todos os seguintes também liberam). */
export function getEntryPlanFor(professionId) {
  return PLANS.find((plan) => plan.professionals.some(({ id }) => id === professionId)) ?? null
}

/** Valor cobrado por mês na assinatura. */
export function getMonthlyCharge(plan) {
  return plan.price
}
