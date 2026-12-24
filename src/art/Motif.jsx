import { MOTIF } from './motif'
import rosette from './rosette.svg'

/** The tile as SVG. `turns` rotates it in quarter turns. */
export function Motif({ turns = 0, className = '' }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className} style={{ rotate: `${turns * 90}deg` }}>
      <rect width="100" height="100" fill="var(--color-glaze)" />
      {MOTIF.map(([d, fill]) => <path key={d} d={d} fill={`var(--color-${fill})`} />)}
    </svg>
  )
}

/** A strip of rosettes, two tiles high, that fills its width. rosette.svg is four motifs around a corner. */
export function TileBorder({ className = '' }) {
  return <div aria-hidden="true" className={`h-16 bg-[length:auto_100%] bg-center bg-repeat-x md:h-24 ${className}`} style={{ backgroundImage: `url("${rosette}")` }} />
}
