import { useEffect, useMemo } from 'react'
import { LuArrowLeft, LuBadgeCheck, LuClock, LuEyeOff, LuLock, LuPhone, LuUnlink, LuVideoOff } from 'react-icons/lu'
import { Link, useParams } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import { Logo } from '@/components/ui/Logo'
import { SimulationNote } from '@/components/ui/SimulationNote'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { CaregiverAvatar } from '@/features/caregivers/components/CaregiverAvatar'
import { ContactButtons } from '@/features/support/components/ContactButtons'
import { useNow } from '@/hooks/useNow'
import { formatRelativeDay, formatTime, fromISODate } from '@/utils/date'
import { getSimulatedPosition } from '../cityCoordinates'
import { LiveBadge } from '../components/LiveBadge'
import { LiveVideo } from '../components/LiveVideo'
import { LocationCard } from '../components/LocationCard'
import { getLiveStatus, getLiveWindow, readShareToken } from '../session'

const PAGE_TITLE = 'Acompanhamento ao vivo | CUIDA+'

/** "em 2 h 15 min", "em 12 min" ou "em menos de 1 minuto". */
function formatTimeUntil(ms) {
  const totalMinutes = Math.ceil(ms / 60_000)
  if (totalMinutes <= 1) return 'em menos de 1 minuto'
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  if (hours === 0) return `em ${minutes} min`
  return minutes === 0 ? `em ${hours} h` : `em ${hours} h ${minutes} min`
}

/** "hoje às 13:45", "amanhã às 13:45" ou "qua, 1 de out, às 13:45". */
function formatWhen(date) {
  const day = formatRelativeDay(date)
  const time = formatTime(date)
  return day === 'Hoje' || day === 'Amanhã' ? `${day.toLowerCase()} às ${time}` : `${day}, às ${time}`
}

/**
 * Página pública do link de acompanhamento (/acompanhar/:token). Não precisa de login: tudo o que ela mostra
 * sai do token e do relógio, então abre no celular de quem recebeu o link.
 */
export function LiveViewPage() {
  const { token } = useParams()
  const { user } = useAuth()
  const now = useNow(1000)
  const share = useMemo(() => readShareToken(token), [token])

  useEffect(() => {
    const previous = document.title
    document.title = PAGE_TITLE
    return () => {
      document.title = previous
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#f5faff] text-[#18324a]">
      <header className="border-b bg-white">
        <div className="container flex min-h-18 items-center justify-between gap-4 py-3">
          <Link to="/" className="flex items-center" aria-label="CUIDA+, página inicial">
            <Logo className="h-10" />
          </Link>
          {user ? (
            <Link
              to="/inicio"
              className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-bold text-[#1f5e8d] transition hover:bg-[#eef6fd]"
            >
              <LuArrowLeft size={18} aria-hidden="true" />
              Voltar ao app
            </Link>
          ) : (
            <span className="text-sm font-bold text-[#5b748b]">Acompanhamento ao vivo</span>
          )}
        </div>
      </header>

      <main className="container py-8 sm:py-10">
        {share ? <WatchContent share={share} now={now} /> : <InvalidLink />}
      </main>
    </div>
  )
}

function WatchContent({ share, now }) {
  const { visit, caregiver, isDemo } = share
  const liveWindow = getLiveWindow(visit)
  const status = getLiveStatus(liveWindow, now)

  if (status === 'waiting') return <Waiting share={share} liveWindow={liveWindow} now={now} />
  if (status === 'ended') return <Ended share={share} liveWindow={liveWindow} />

  const position = getSimulatedPosition(caregiver.city, visit.id)
  const started = now >= liveWindow.startsAt

  return (
    <>
      <header>
        <div className="flex flex-wrap items-center gap-2">
          <LiveBadge paused={status === 'paused'} />
          {isDemo && <DemoChip />}
        </div>
        <h1 className="font-display mt-4 text-4xl font-semibold tracking-[-0.045em] text-[#12395a] sm:text-5xl">
          Visita de {caregiver.name}
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-[#5b748b]">
          {caregiver.role} ·{' '}
          {started
            ? `em andamento, até as ${formatTime(liveWindow.endsAt)}`
            : `chegando, a visita começa às ${formatTime(liveWindow.startsAt)}`}
        </p>
      </header>

      <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-5">
          <LiveVideo caregiver={caregiver} opensAt={liveWindow.opensAt} now={now} paused={status === 'paused'} />
          <ul className="grid gap-3 sm:grid-cols-2">
            <li className="flex items-start gap-3 rounded-2xl border bg-white p-4 text-sm leading-relaxed text-[#245a82]">
              <LuLock size={18} className="mt-0.5 shrink-0 text-[#2d7bbf]" aria-hidden="true" />
              <span>
                <strong className="text-[#173f62]">Só para acompanhar.</strong> É proibido gravar a tela, tirar fotos ou
                divulgar esta transmissão.
              </span>
            </li>
            <li className="flex items-start gap-3 rounded-2xl border bg-white p-4 text-sm leading-relaxed text-[#245a82]">
              <LuEyeOff size={18} className="mt-0.5 shrink-0 text-[#2d7bbf]" aria-hidden="true" />
              <span>
                <strong className="text-[#173f62]">Privacidade.</strong> A transmissão pausa em momentos íntimos, como
                banho e higiene.
              </span>
            </li>
          </ul>
        </div>

        <aside className="space-y-6">
          <CaregiverCard caregiver={caregiver} />
          <LocationCard position={position} city={caregiver.city} now={now} />
          <HelpCard />
        </aside>
      </div>

      <SimulationNote className="mt-8">
        Demonstração: a imagem, o som e a localização são simulados. Na versão final, eles vêm em tempo real da
        câmera corporal do profissional.
      </SimulationNote>
    </>
  )
}

function DemoChip() {
  return (
    <span className="rounded-full bg-[#fff3d9] px-3 py-1.5 text-xs font-extrabold tracking-[0.08em] text-[#8a560b]">
      VISITA DE DEMONSTRAÇÃO
    </span>
  )
}

function CaregiverCard({ caregiver }) {
  return (
    <Card aria-labelledby="profissional-da-visita">
      <p className="section-kicker">PROFISSIONAL</p>
      <div className="mt-4 flex items-center gap-4">
        <CaregiverAvatar caregiver={caregiver} size="lg" />
        <div className="min-w-0">
          <h2 id="profissional-da-visita" className="truncate text-lg font-extrabold text-[#173f62]">
            {caregiver.name}
          </h2>
          <p className="text-sm text-[#5b748b]">{caregiver.role}</p>
        </div>
      </div>
      <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-[#245a82]">
        <LuBadgeCheck size={18} className="mt-0.5 shrink-0 text-[#2d7bbf]" aria-hidden="true" />
        Verificado pela CUIDA+, com uniforme oficial e a câmera corporal do Kit de Proteção.
      </p>
    </Card>
  )
}

function HelpCard() {
  return (
    <Card aria-labelledby="viu-algo-errado">
      <p className="section-kicker">PRECISA DE AJUDA?</p>
      <h2 id="viu-algo-errado" className="font-display mt-2 text-2xl font-semibold text-[#12395a]">
        Viu algo preocupante?
      </h2>
      <a
        href="tel:192"
        className="mt-4 flex min-h-14 items-center gap-3 rounded-2xl bg-[#d93a2b] px-4 text-white transition hover:bg-[#bf3123] active:scale-[0.98]"
      >
        <LuPhone size={22} className="shrink-0 text-[#ffd9d4]" aria-hidden="true" />
        <span>
          <span className="block text-xs font-bold uppercase tracking-[0.08em] text-[#ffd9d4]">Emergência</span>
          <span className="block font-extrabold">SAMU 192</span>
        </span>
      </a>
      <p className="mt-4 text-sm leading-relaxed text-[#5b748b]">Para falar com a equipe CUIDA+:</p>
      <ContactButtons stacked className="mt-3" />
    </Card>
  )
}

/** Cartão central dos estados sem vídeo (link inválido, ainda não começou, encerrado). */
function StatePanel({ icon: Icon, kicker, title, children }) {
  return (
    <Card className="mx-auto max-w-2xl p-8 text-center sm:p-10">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e5f3ff] text-[#1f5e8d]">
        <Icon size={28} aria-hidden="true" />
      </span>
      <p className="section-kicker mt-6">{kicker}</p>
      <h1 className="font-display mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#12395a] sm:text-4xl">{title}</h1>
      <div className="mt-4 space-y-4 leading-relaxed text-[#5b748b]">{children}</div>
    </Card>
  )
}

function VisitSummary({ caregiver, liveWindow }) {
  return (
    <div className="mx-auto flex max-w-sm items-center gap-4 rounded-2xl border bg-[#f7fbff] p-4 text-left">
      <CaregiverAvatar caregiver={caregiver} />
      <div className="min-w-0">
        <p className="truncate font-extrabold text-[#173f62]">{caregiver.name}</p>
        <p className="text-sm text-[#5b748b]">
          {caregiver.role} · {formatRelativeDay(liveWindow.startsAt)}, das {formatTime(liveWindow.startsAt)} às{' '}
          {formatTime(liveWindow.endsAt)}
        </p>
      </div>
    </div>
  )
}

function Waiting({ share, liveWindow, now }) {
  return (
    <StatePanel icon={LuClock} kicker="AINDA NÃO COMEÇOU" title={`A transmissão começa ${formatWhen(liveWindow.opensAt)}`}>
      <p className="text-lg font-bold text-[#245a82]">{formatTimeUntil(liveWindow.opensAt - now)}</p>
      <VisitSummary caregiver={share.caregiver} liveWindow={liveWindow} />
      <p>A câmera liga 15 minutos antes da visita. Deixe esta página aberta: ela começa sozinha.</p>
    </StatePanel>
  )
}

function Ended({ share, liveWindow }) {
  return (
    <StatePanel
      icon={LuVideoOff}
      kicker="TRANSMISSÃO ENCERRADA"
      title={`A visita terminou ${formatWhen(liveWindow.endsAt)}`}
    >
      <VisitSummary caregiver={share.caregiver} liveWindow={liveWindow} />
      <p>
        Este link não funciona mais. As gravações ficam guardadas com segurança e só são acessadas com pedido formal
        do responsável.
      </p>
      <Link
        to="/"
        className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#2d7bbf] px-6 font-extrabold text-white transition hover:bg-[#236596]"
      >
        Conhecer a CUIDA+
      </Link>
    </StatePanel>
  )
}

function InvalidLink() {
  return (
    <StatePanel icon={LuUnlink} kicker="LINK INVÁLIDO" title="Não conseguimos abrir esta transmissão">
      <p>Confira se o link foi copiado inteiro, ou peça um novo a quem enviou.</p>
      <Link
        to="/"
        className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#2d7bbf] px-6 font-extrabold text-white transition hover:bg-[#236596]"
      >
        Conhecer a CUIDA+
      </Link>
    </StatePanel>
  )
}
