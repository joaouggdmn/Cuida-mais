import { createContext, useCallback, useMemo, useState } from 'react'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { getPlan } from '@/features/subscription/plans'
import {
  activateSubscription,
  cancelSubscription,
  loadSubscription,
} from '@/features/subscription/services/subscriptionStorage'

export const SubscriptionContext = createContext(null)

/** Plano do usuário logado. Sem plano ativo, não dá para agendar nem usar o chat. */
export function SubscriptionProvider({ children }) {
  const { user } = useAuth()
  const [subscription, setSubscription] = useState(() => loadSubscription(user.id))

  const subscribe = useCallback(
    (plan, payment, termsAcceptance) => {
      const next = activateSubscription(user.id, plan, payment, termsAcceptance)
      setSubscription(next)
      return next
    },
    [user.id],
  )

  const cancel = useCallback(() => setSubscription(cancelSubscription(user.id)), [user.id])

  const value = useMemo(() => {
    const plan = subscription ? getPlan(subscription.planId) : null
    const hasActivePlan = subscription?.status === 'active' && plan !== null
    return { subscription, plan, hasActivePlan, subscribe, cancel }
  }, [subscription, subscribe, cancel])

  return <SubscriptionContext.Provider value={value}>{children}</SubscriptionContext.Provider>
}
