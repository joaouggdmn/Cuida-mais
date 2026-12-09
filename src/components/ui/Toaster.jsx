import { Toaster as SonnerToaster } from 'sonner'

const toasterStyle = {
  '--normal-bg': '#ffffff',
  '--normal-text': '#18324a',
  '--normal-border': '#dbe8f5',
}

// `--toast-offset-bottom` só existe quando a barra inferior da área logada está na tela (globals.css).
const offset = { bottom: 'var(--toast-offset-bottom, 24px)' }
const mobileOffset = { bottom: 'var(--toast-offset-bottom, 16px)' }

export function Toaster() {
  return <SonnerToaster theme="light" style={toasterStyle} offset={offset} mobileOffset={mobileOffset} />
}
