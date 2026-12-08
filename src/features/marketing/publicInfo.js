// Informações públicas da landing sem dependências (nada de ícones ou React):
// também são lidas pela função serverless do suporte com IA (api/_lib/supportKnowledge.js).

export const CITIES = [
  'Nova Veneza',
  'Siderópolis',
  'Criciúma',
  'Içara',
  'Balneário Rincão',
  'Lauro Müller',
  'Morro Grande',
  'Outros',
]

export const FAQ_ITEMS = [
  {
    question: 'Como encontro o cuidado certo para a minha família?',
    answer:
      'Começamos ouvindo. Em uma conversa inicial, entendemos a rotina, as necessidades e o jeito de viver da pessoa idosa para desenhar um plano de cuidado que faça sentido.',
  },
  {
    question: 'O atendimento pode acontecer na casa da pessoa idosa?',
    answer:
      'Sim. A CUIDA+ foi imaginada para levar acolhimento até onde a vida acontece: em casa, com respeito à autonomia, aos horários e às histórias de cada pessoa.',
  },
  {
    question: 'Como funciona a câmera do Kit de Proteção?',
    answer:
      'Em todos os planos, o profissional atende com uma câmera corporal presa ao uniforme, que grava imagem e áudio só durante o atendimento, para proteger o idoso e o profissional. A gravação é suspensa em momentos íntimos, como banho e higiene. Os arquivos ficam em ambiente seguro, de acordo com a LGPD, e só são acessados com pedido formal do responsável, em caso de ocorrência, auditoria ou ordem judicial. Nada é divulgado. A autorização é dada no termo de monitoramento, aceito ao assinar o plano.',
  },
  {
    question: 'A família acompanha o que está acontecendo?',
    answer:
      'A comunicação é simples e próxima. Combinamos junto à família a melhor forma de manter todos informados sobre a rotina e os próximos passos.',
  },
]
