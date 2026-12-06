import { useMemo } from 'react'

const SIZE = 25
const FINDER = 7

/** Gerador pseudoaleatório com semente (FNV-1a + xorshift): o mesmo código desenha sempre o mesmo QR. */
function seededRandom(seed) {
  let state = 2166136261
  for (const char of seed) state = Math.imul(state ^ char.charCodeAt(0), 16777619)
  state ||= 1
  return () => {
    state ^= state << 13
    state ^= state >>> 17
    state ^= state << 5
    return (state >>> 0) / 4294967296
  }
}

const inFinderArea = (x, y) =>
  (x <= FINDER && y <= FINDER) || (x >= SIZE - FINDER - 1 && y <= FINDER) || (x <= FINDER && y >= SIZE - FINDER - 1)

function finderCells(originX, originY) {
  const cells = []
  for (let y = 0; y < FINDER; y += 1) {
    for (let x = 0; x < FINDER; x += 1) {
      const ring = Math.min(x, y, FINDER - 1 - x, FINDER - 1 - y)
      if (ring !== 1) cells.push([originX + x, originY + y])
    }
  }
  return cells
}

function buildPath(value) {
  const random = seededRandom(value)
  const cells = [...finderCells(0, 0), ...finderCells(SIZE - FINDER, 0), ...finderCells(0, SIZE - FINDER)]
  for (let y = 0; y < SIZE; y += 1) {
    for (let x = 0; x < SIZE; x += 1) {
      if (!inFinderArea(x, y) && random() < 0.5) cells.push([x, y])
    }
  }
  return cells.map(([x, y]) => `M${x} ${y}h1v1h-1z`).join('')
}

/** QR Code só ilustrativo: tem a aparência de um, mas não é lido por nenhum app. */
export function FakeQrCode({ value, className = '' }) {
  const path = useMemo(() => buildPath(value), [value])
  return (
    <svg
      viewBox={`-2 -2 ${SIZE + 4} ${SIZE + 4}`}
      role="img"
      aria-label="QR Code ilustrativo do PIX (simulação)"
      shapeRendering="crispEdges"
      className={className}
    >
      <rect x="-2" y="-2" width={SIZE + 4} height={SIZE + 4} fill="#ffffff" />
      <path d={path} fill="#12395a" />
    </svg>
  )
}
