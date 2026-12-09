import { useCallback, useEffect, useRef, useState } from 'react'
import { LuEyeOff, LuVolume2, LuVolumeX } from 'react-icons/lu'
import posterImage from '@/assets/images/profissional-idosa.png'
import { DEMO_VIDEO_SRC } from '../config'
import { LiveBadge } from './LiveBadge'

const clockFormat = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })

/** Barras de volume animadas, enquanto o som está ligado. */
function AudioBars() {
  return (
    <span className="flex h-4 items-end gap-0.5" aria-hidden="true">
      {[0, 180, 90, 270].map((delay) => (
        <span
          key={delay}
          className="h-full w-1 origin-bottom rounded-full bg-white motion-safe:animate-equalizer"
          style={{ animationDelay: `${delay}ms` }}
        />
      ))}
    </span>
  )
}

/**
 * Player da câmera corporal. SIMULAÇÃO: toca o vídeo de demonstração em loop, sincronizado pelo horário em que
 * a transmissão abriu, para todos que assistem verem o mesmo momento. Sem o arquivo, mostra uma imagem no lugar.
 */
export function LiveVideo({ caregiver, opensAt, now, paused = false }) {
  const videoRef = useRef(null)
  const [muted, setMuted] = useState(true)
  const [failed, setFailed] = useState(false)

  // Leva o vídeo para o ponto "ao vivo": quanto tempo passou desde que a transmissão abriu.
  const syncToLive = useCallback(() => {
    const video = videoRef.current
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return
    const elapsed = (Date.now() - opensAt.getTime()) / 1000
    video.currentTime = ((elapsed % video.duration) + video.duration) % video.duration
  }, [opensAt])

  useEffect(() => {
    const video = videoRef.current
    if (!video || failed) return
    if (paused) {
      video.pause()
    } else {
      syncToLive()
      // O navegador pode recusar tocar sozinho; o botão de som tenta de novo com o toque da pessoa.
      video.play().catch(() => {})
    }
  }, [paused, failed, syncToLive])

  const toggleSound = () => {
    const video = videoRef.current
    const nextMuted = !muted
    setMuted(nextMuted)
    if (!video) return
    video.muted = nextMuted
    if (!nextMuted) video.play().catch(() => {})
  }

  const handleLoadedMetadata = () => {
    syncToLive()
    if (!paused) videoRef.current?.play().catch(() => {})
  }

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] sm:aspect-video bg-[#0b1f31] shadow-[0_18px_50px_rgba(18,57,90,0.18)]">
      {failed ? (
        <img
          src={posterImage}
          alt={`Imagem ilustrativa da visita de ${caregiver.name}`}
          className="h-full w-full object-cover motion-safe:animate-slow-pan"
        />
      ) : (
        <video
          ref={videoRef}
          src={DEMO_VIDEO_SRC}
          poster={posterImage}
          muted
          loop
          playsInline
          preload="auto"
          onLoadedMetadata={handleLoadedMetadata}
          onError={() => setFailed(true)}
          aria-label={`Imagem ao vivo da câmera corporal de ${caregiver.name}`}
          className="h-full w-full object-cover"
        />
      )}

      {/* Sombra no topo e na base, para os selos ficarem legíveis sobre qualquer imagem. */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/60"
        aria-hidden="true"
      />

      {/* Fundo opaco: na pausa de privacidade, nada da imagem aparece. Os selos e o relógio continuam por cima. */}
      {paused && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0b1f31] px-6 pt-8 text-center text-white">
          <span className="hidden h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#ffd98a] sm:flex">
            <LuEyeOff size={28} aria-hidden="true" />
          </span>
          <p className="font-display text-xl font-semibold sm:mt-4 sm:text-3xl">Pausa de privacidade</p>
          <p className="mt-1 max-w-md text-sm leading-relaxed text-[#d7e7f5] sm:mt-2 sm:text-base">
            <span className="sm:hidden">Momento íntimo, como banho. Volta sozinha.</span>
            <span className="hidden sm:inline">
              Imagem e som pausados durante um momento íntimo, como banho ou higiene. A transmissão volta sozinha.
            </span>
          </p>
        </div>
      )}

      <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-3 sm:p-4">
        <LiveBadge paused={paused} />
        <span className="rounded-full bg-black/45 px-3 py-1.5 font-mono text-xs font-bold text-white tabular-nums sm:text-sm">
          {clockFormat.format(now)}
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3 sm:p-4">
        <p className="min-w-0 text-xs font-bold text-white/90 sm:text-sm">
          <span className="block truncate">Câmera corporal · {caregiver.name}</span>
          {failed && !paused && <span className="block truncate font-medium text-white/70">Imagem ilustrativa</span>}
        </p>
        {!failed && !paused && (
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={!muted}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-white/95 px-4 text-sm font-extrabold text-[#12395a] transition hover:bg-white"
          >
            {muted ? <LuVolumeX size={18} aria-hidden="true" /> : <LuVolume2 size={18} aria-hidden="true" />}
            {muted ? 'Ativar som' : 'Silenciar'}
            {!muted && (
              <span className="rounded-full bg-[#12395a] px-1.5 py-1">
                <AudioBars />
              </span>
            )}
          </button>
        )}
      </div>
    </div>
  )
}
