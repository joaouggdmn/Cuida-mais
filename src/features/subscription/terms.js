// Termos que a pessoa precisa aceitar para assinar um plano (na tela de assinatura, antes do pagamento).
// Ao mudar o texto de um termo, troque TERMS_VERSION: a assinatura guarda a versão aceita.
export const TERMS_VERSION = '2026-12-08.1'

export const SUBSCRIPTION_TERMS = [
  {
    id: 'monitoramento',
    title: 'Termo de Autorização de Uso de Imagem, Voz e Monitoramento',
    heading: 'Termo de ciência e autorização de monitoramento por imagem e áudio',
    intro:
      'Pelo presente termo, o(a) Contratante/Responsável Legal (e o(a) beneficiário(a) do atendimento, quando aplicável) declara estar ciente e autoriza a captação, a transmissão ao vivo e o armazenamento temporário de imagens, áudio e localização realizados por meio do Kit de Proteção Cuida+ (câmera corporal acoplada ao uniforme do profissional) exclusivamente durante o período de prestação dos serviços contratados.',
    clauses: [
      {
        title: 'Finalidade e Base Legal',
        text: 'O monitoramento tem como finalidade estrita a proteção da vida, a integridade física e a segurança tanto do idoso assistido quanto do profissional, prevenindo negligências e garantindo a transparência do atendimento, em conformidade com a Lei Geral de Proteção de Dados Pessoais — LGPD (Lei nº 13.709/2018, art. 7º, incisos I, VII e IX), com a Constituição Federal (art. 5º, inciso X) e com o Código Civil (art. 20).',
      },
      {
        title: 'Limites de Privacidade',
        text: 'Em respeito à intimidade e à dignidade humana, a gravação e a transmissão são terminantemente suspensas ou vedadas em ambientes íntimos (como banheiros ou momentos de higiene pessoal), sendo proibida qualquer divulgação pública, comercial ou compartilhamento com terceiros não autorizados.',
      },
      {
        title: 'Transmissão ao Vivo',
        text: 'A partir de 15 (quinze) minutos antes do horário agendado e até o término do atendimento, a imagem, o áudio e a localização captados pelo Kit de Proteção podem ser acompanhados ao vivo pelo Contratante e pelas pessoas de confiança a quem o(a) beneficiário(a) ou o Responsável Legal enviar o link de acompanhamento. O link é pessoal, temporário e perde a validade ao fim do atendimento. O acesso é somente para visualização, sendo vedado a quem assiste gravar, fotografar, reproduzir ou divulgar a transmissão, sob pena de responsabilização nos termos da lei. O envio do link a terceiros é de responsabilidade de quem o compartilha.',
      },
      {
        title: 'Guarda e Acesso aos Registros',
        text: 'Os arquivos ficam protegidos em ambiente seguro pelo prazo legal de retenção operacional, podendo ser acessados apenas mediante solicitação formal do Responsável Legal em caso de ocorrência, auditoria de qualidade ou requisição judicial.',
      },
    ],
    consent:
      'Li, compreendi e autorizo o monitoramento por imagem, áudio e localização, inclusive a transmissão ao vivo para as pessoas de confiança que eu escolher, para fins exclusivos de segurança e proteção do idoso.',
  },
  {
    id: 'carga-horaria',
    title: 'Termo de Ciência de Carga Horária e Revezamento de Profissionais',
    heading: 'Termo de ciência sobre limite de carga horária e escala de revezamento',
    intro:
      'Ao selecionar um profissional de sua preferência para o acompanhamento do idoso na plataforma Cuida+, o(a) Contratante declara estar ciente e concorda com as regras trabalhistas e operacionais de carga horária vigentes no Brasil:',
    clauses: [
      {
        title: 'Limite Legal de Jornada',
        text: 'Nenhum profissional vinculado à plataforma poderá ultrapassar a jornada máxima permitida por lei — seja o limite padrão de 8 horas diárias e 44 horas semanais ou o regime especial de 12 horas de trabalho seguidas por 36 horas ininterruptas de descanso (Escala 12x36), nos termos da Consolidação das Leis do Trabalho — CLT (art. 59-A, alterado pela Lei nº 13.467/2017) e da Lei Complementar nº 150/2015 (art. 10).',
      },
      {
        title: 'Preferência por Profissional e Troca Obrigatória',
        text: 'Caso a família manifeste preferência por um(a) profissional ou especialista específico(a), esse profissional atuará dentro do seu limite legal de horas e turnos. Nos períodos de folga obrigatória, descanso interjornada ou cobertura de turnos complementares (como nos planos de 5 dias semanais ou cobertura 24 horas), haverá a troca obrigatória por outro profissional qualificado da escala selecionada pela família, evitando fadiga e garantindo a qualidade e a segurança do cuidado.',
      },
      {
        title: 'Proibição de Horas Extras Contínuas',
        text: 'Não é permitida a exigência de permanência contínua do mesmo profissional além do horário contratado ou sem a devida substituição da equipe de revezamento.',
      },
    ],
    consent:
      'Declaro estar ciente das leis de carga horária e concordo com o revezamento obrigatório de profissionais nos períodos de descanso do(a) profissional escolhido(a).',
  },
]

/** Registro guardado na assinatura: quais termos, em que versão e quando foram aceitos. */
export function buildTermsAcceptance() {
  return {
    version: TERMS_VERSION,
    termIds: SUBSCRIPTION_TERMS.map(({ id }) => id),
    acceptedAt: new Date().toISOString(),
  }
}
