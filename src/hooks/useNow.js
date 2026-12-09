import { useEffect, useState } from 'react'

/** A hora atual, atualizada a cada `intervalMs` (para relógios, contagens regressivas e janelas de horário). */
export function useNow(intervalMs = 1000) {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), intervalMs)
    return () => window.clearInterval(timer)
  }, [intervalMs])

  return now
}
