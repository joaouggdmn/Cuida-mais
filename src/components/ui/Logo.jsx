import logoColor from '@/assets/brand/logo.png'
import logoWhite from '@/assets/brand/logo-white.png'

const SOURCES = { color: logoColor, white: logoWhite }

/**
 * Logo do CUIDA+ (símbolo + nome). `variant="white"` para fundos escuros.
 * Por padrão é decorativo (`alt=""`): os links que o envolvem já têm `aria-label`. Fora de um link, passe `alt`.
 */
export function Logo({ variant = 'color', alt = '', className = 'h-11' }) {
  return <img src={SOURCES[variant] ?? logoColor} alt={alt} width={745} height={286} className={`w-auto ${className}`} />
}
