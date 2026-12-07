import { useEffect, useRef } from 'react'
import { LuX } from 'react-icons/lu'

/**
 * Diálogo modal nativo (<dialog>). `open` abre e fecha; Esc e clique no fundo escurecido chamam `onClose`.
 * `labelledBy` é o id do título dentro do conteúdo.
 */
export function Dialog({ open, onClose, labelledBy, children }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      // Clique no fundo escurecido (fora do conteúdo) fecha o diálogo.
      onClick={(event) => event.target === dialogRef.current && dialogRef.current.close()}
      aria-labelledby={labelledBy}
      className="m-auto w-[min(30rem,calc(100%-2rem))] rounded-[1.6rem] border bg-white p-0 text-[#18324a] shadow-[0_24px_60px_rgba(18,57,90,0.25)] backdrop:bg-[#12395a]/45"
    >
      {open && <div className="p-6 sm:p-7">{children}</div>}
    </dialog>
  )
}

/** Botão "X" do canto do diálogo. */
export function DialogCloseButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Fechar"
      className="flex h-11 w-11 items-center justify-center rounded-full text-[#5b748b] transition hover:bg-[#f1f7fc]"
    >
      <LuX size={20} aria-hidden="true" />
    </button>
  )
}
