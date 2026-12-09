import { LuExternalLink, LuMapPin } from 'react-icons/lu'
import { Card } from '@/components/ui/Card'
import { LOCATION_REFRESH_SECONDS } from '../config'

// Metade da largura do mapa, em graus (uns 600 m para cada lado).
const SPAN = 0.006

/**
 * Mapa com a localização da visita (OpenStreetMap, sem chave de API).
 * SIMULAÇÃO: o ponto é aproximado e fixo; na versão real, vem do GPS da câmera a cada poucos segundos.
 */
export function LocationCard({ position, city, now }) {
  const lat = position.lat.toFixed(5)
  const lon = position.lon.toFixed(5)
  const bbox = [position.lon - SPAN, position.lat - SPAN * 0.7, position.lon + SPAN, position.lat + SPAN * 0.7]
    .map((value) => value.toFixed(5))
    .join(',')
  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`
  const fullMap = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=17/${lat}/${lon}`
  const secondsAgo = Math.floor(now.getTime() / 1000) % LOCATION_REFRESH_SECONDS

  return (
    <Card aria-labelledby="localizacao-visita">
      <p className="section-kicker">LOCALIZAÇÃO</p>
      <h2 id="localizacao-visita" className="font-display mt-2 text-2xl font-semibold text-[#12395a]">
        Onde está a visita
      </h2>

      <div className="mt-4 aspect-[4/3] overflow-hidden rounded-2xl border bg-[#eef5fb]">
        <iframe
          title={`Mapa com a localização aproximada da visita, em ${city}`}
          src={mapSrc}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full"
        />
      </div>

      <p className="mt-4 flex items-start gap-2 font-bold text-[#173f62]">
        <LuMapPin size={18} className="mt-0.5 shrink-0 text-[#d93a2b]" aria-hidden="true" />
        <span>
          {city}, SC <span className="font-medium text-[#5b748b]">· localização aproximada</span>
        </span>
      </p>
      <p className="mt-1 pl-[26px] text-sm text-[#5b748b]">
        Atualizada {secondsAgo === 0 ? 'agora' : `há ${secondsAgo} s`}
      </p>
      <a
        href={fullMap}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border bg-white px-4 text-sm font-extrabold text-[#1f5e8d] transition hover:bg-[#e5f3ff]"
      >
        <LuExternalLink size={16} aria-hidden="true" />
        Abrir no mapa
      </a>
    </Card>
  )
}
