// Centro aproximado das cidades atendidas (as dos profissionais em mocks/caregivers.js).
const CITY_COORDINATES = {
  Criciúma: { lat: -28.6775, lon: -49.3697 },
  Içara: { lat: -28.7133, lon: -49.3003 },
  'Nova Veneza': { lat: -28.6367, lon: -49.4983 },
  Siderópolis: { lat: -28.5978, lon: -49.425 },
}

const FALLBACK = CITY_COORDINATES.Criciúma
// Até uns 700 m para cada lado do centro.
const MAX_OFFSET = 0.0065

/** Número fixo (0 a 1) a partir de um texto, para a mesma visita cair sempre no mesmo ponto. */
function seeded(text, salt) {
  let hash = 2166136261
  for (const char of `${salt}:${text}`) {
    hash ^= char.codePointAt(0)
    hash = Math.imul(hash, 16777619)
  }
  return (hash >>> 0) / 4294967295
}

/** Ponto simulado da visita: o centro da cidade do profissional, deslocado de forma fixa pelo id da visita. */
export function getSimulatedPosition(city, visitId) {
  const center = CITY_COORDINATES[city] ?? FALLBACK
  return {
    lat: center.lat + (seeded(visitId, 'lat') * 2 - 1) * MAX_OFFSET,
    lon: center.lon + (seeded(visitId, 'lon') * 2 - 1) * MAX_OFFSET,
  }
}
