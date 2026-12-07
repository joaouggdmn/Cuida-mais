import { getItem, setItem } from '@/lib/storage/storage'

const key = (userId) => `chats:${userId}`

// As conversas de exemplo que eram criadas para todo usuário tinham ids como "maria-0".
// As mensagens de verdade usam UUID.
const SAMPLE_MESSAGE_ID = /^[a-z]+-\d+$/

/** Tira as mensagens de exemplo salvas antes e as conversas que ficaram vazias. */
function removeSampleMessages(conversations) {
  return conversations
    .map((conversation) => {
      const messages = conversation.messages.filter((message) => !SAMPLE_MESSAGE_ID.test(message.id))
      const changed = messages.length !== conversation.messages.length
      return { ...conversation, messages, unread: changed ? 0 : conversation.unread }
    })
    .filter((conversation) => conversation.messages.length > 0)
}

/** Conversas do usuário. O chat começa vazio: cada conversa nasce depois de um agendamento. */
export function loadConversations(userId) {
  const saved = getItem(key(userId))
  return Array.isArray(saved) ? removeSampleMessages(saved) : []
}

export function saveConversations(userId, conversations) {
  setItem(key(userId), conversations)
}
