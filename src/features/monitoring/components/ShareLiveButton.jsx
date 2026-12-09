import { useState } from 'react'
import { LuShare2 } from 'react-icons/lu'
import { ShareLiveDialog } from './ShareLiveDialog'

/** Botão que abre o diálogo de enviar o link da transmissão. O estilo vem de quem usa. */
export function ShareLiveButton({ booking, className, children = 'Enviar para alguém de confiança', iconSize = 18 }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        <LuShare2 size={iconSize} aria-hidden="true" />
        {children}
      </button>
      <ShareLiveDialog booking={booking} open={open} onClose={() => setOpen(false)} />
    </>
  )
}
