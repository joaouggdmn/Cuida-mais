// Acompanhamento ao vivo da visita (câmera corporal do Kit de Proteção).
// Por enquanto é uma SIMULAÇÃO: o vídeo é um arquivo de demonstração e a localização é aproximada.
// Na versão real, a câmera envia imagem, áudio e GPS para um servidor de mídia (ex.: LiveKit),
// e a API Spring Boot libera o acesso de cada link só durante a visita.

/** Quantos minutos antes do horário marcado a transmissão liga. */
export const LEAD_MINUTES = 15

/**
 * Pausa de privacidade simulada (minutos depois do início da visita). Na versão real, o profissional pausa
 * a câmera em momentos íntimos, como banho e higiene, como diz o termo de monitoramento.
 */
export const PRIVACY_PAUSE = { fromMinute: 35, toMinute: 42 }

/** De quantos em quantos segundos a localização simulada "atualiza". */
export const LOCATION_REFRESH_SECONDS = 5

/** Vídeo de demonstração (em `public/`). Se o arquivo não existir, o player mostra uma imagem no lugar. */
export const DEMO_VIDEO_SRC = '/demo/visita-ao-vivo.mp4'

/** Rota pública que mostra a transmissão para quem recebeu o link. */
export const WATCH_PATH = '/acompanhar'
