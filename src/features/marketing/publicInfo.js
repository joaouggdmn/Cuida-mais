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
      'Em todos os planos, o profissional atende com uma câmera corporal presa ao uniforme, que capta imagem, áudio e localização só durante o atendimento, para proteger o idoso e o profissional. A câmera pausa em momentos íntimos, como banho e higiene. A transmissão ao vivo vai só para quem o idoso ou o responsável escolher, por um link temporário. As gravações ficam em ambiente seguro, de acordo com a LGPD, e só são acessadas com pedido formal do responsável, em caso de ocorrência, auditoria ou ordem judicial. Nada é divulgado. A autorização é dada no termo de monitoramento, aceito ao assinar o plano.',
  },
  {
    question: 'A família acompanha o que está acontecendo?',
    answer:
      'Sim, e ao vivo, se quiser. 15 minutos antes de cada visita, a câmera do profissional liga e o app mostra um link para o idoso ou o responsável mandar a alguém de confiança. Quem recebe vê a imagem, ouve o som e acompanha a localização até o fim da visita, sem precisar de conta; depois o link para de funcionar. Além disso, o chat com o profissional ajuda a combinar a rotina e os próximos passos.',
  },
]
