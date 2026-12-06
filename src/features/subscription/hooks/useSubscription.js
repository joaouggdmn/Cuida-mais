import { useContext } from 'react'
import { SubscriptionContext } from '@/contexts/SubscriptionContext'

export function useSubscription() {
  const context = useContext(SubscriptionContext)
  if (!context) throw new Error('useSubscription precisa estar dentro de <SubscriptionProvider>.')
  return context
}
