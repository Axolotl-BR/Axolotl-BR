// Enfeites de Natal da branch natal: chapéu de Papai Noel em pixel art e pisca-pisca.

// R = vermelho, D = sombra, W = pelúcia branca. A ponta cai pra direita (as costas do axolote).
const HAT = [
  '.........WW',
  '.......DRWW',
  '.....RRRRD.',
  '....RRRRRR.',
  '...RRRRRRD.',
  '..RRRRRRRR.',
  '.WWWWWWWWWW',
  '.WWWWWWWWWW',
]
const FILL: Record<string, string> = { R: '#e0303c', D: '#a81b28', W: '#f4f1f8' }

export function SantaHat({ className }: { className: string }) {
  return (
    <svg className={`santa-hat ${className}`} viewBox="0 0 11 8" shapeRendering="crispEdges" aria-hidden="true">
      {HAT.flatMap((row, y) =>
        [...row].map((p, x) => (p === '.' ? null : <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={FILL[p]} />)),
      )}
    </svg>
  )
}

const BULBS = 28

export function XmasLights() {
  return (
    <div className="xmas-lights" aria-hidden="true">
      {Array.from({ length: BULBS }, (_, i) => (
        <span key={i} className="xmas-bulb" style={{ ['--i' as string]: i }} />
      ))}
    </div>
  )
}
