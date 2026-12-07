import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Roda uma cobrança simulada e entrega o pagamento aprovado a `onPaid`, uma vez só.
 * Se a pessoa trocar de forma de pagamento no meio, o resultado é ignorado.
 */
export function usePaymentRunner(onPaid) {
  const onPaidRef = useRef(onPaid)
  const mountedRef = useRef(false)
  const busyRef = useRef(false)
  const [processing, setProcessing] = useState(false)

  useEffect(() => {
    onPaidRef.current = onPaid
  })

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
    }
  }, [])

  const run = useCallback(async (pay) => {
    if (busyRef.current) return
    busyRef.current = true
    setProcessing(true)
    try {
      const payment = await pay()
      if (mountedRef.current) onPaidRef.current(payment)
    } catch (error) {
      busyRef.current = false
      if (mountedRef.current) setProcessing(false)
      throw error
    }
  }, [])

  return { processing, run }
}
