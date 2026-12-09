import { useEffect, useState } from 'react'
import { LuCheck, LuCopy } from 'react-icons/lu'
import { toast } from 'sonner'

export function CopyButton({ text, label = 'Copiar código', className = '' }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return undefined
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      toast.error('Não foi possível copiar', { description: 'Selecione o texto e copie manualmente.' })
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full border bg-white px-4 text-sm font-extrabold text-[#1f5e8d] transition hover:bg-[#e5f3ff] ${className}`}
    >
      {copied ? <LuCheck size={16} aria-hidden="true" /> : <LuCopy size={16} aria-hidden="true" />}
      <span aria-live="polite">{copied ? 'Copiado' : label}</span>
    </button>
  )
}
