import { motion, useTransform } from 'framer-motion'

const W = 1600
const H = 640
const rand = (n) => { const v = Math.sin(n * 91.7 + 4.2) * 43758.5453; return v - Math.floor(v) }

/** Rows of houses climbing the hill, back to front. Worked out once; the seed keeps it the same. */
const TINTS = ['var(--color-sky)', 'var(--color-wash)', 'var(--color-glaze)']
const hill = (x) => 250 - 135 * Math.exp(-(((x - 430) / 330) ** 2)) - 60 * Math.exp(-(((x - 60) / 200) ** 2))
const houses = []
for (let row = 0; row < 4; row++) {
  let x = -30 + row * 13
  let n = row * 100
  while (x < 980 - row * 20) {
    const w = 46 + rand(n) * 34
    const base = hill(x + w / 2) + 95 + row * 62
    const h = 66 + rand(n + 1) * 46
    houses.push({ n, x, w, y: base - h, h: h + 120, tint: TINTS[Math.floor(rand(n + 2) * 3)], roof: 14 + rand(n + 3) * 14, floors: rand(n + 4) > 0.45 ? 3 : 2 })
    x += w + 1
    n += 5
  }
}

const street = (x) => 556 - x * 0.05
const wave = (y) => `M880 ${y} ${Array.from({ length: 22 }, (_, i) => `q20 ${i % 2 ? 9 : -9} 40 0`).join(' ')}`

function Tram() {
  return (
    <g>
      <path d="M96 -112 L118 -150 M118 -150 h26 M118 -150 h-26" stroke="var(--color-night)" strokeWidth="4" fill="none" />
      <rect x="14" y="-112" width="172" height="12" rx="4" fill="var(--color-night)" />
      <path d="M8 -100 H192 L198 -14 H2 Z" fill="var(--color-lemon)" />
      <path d="M4 -46 H196" stroke="var(--color-glaze)" strokeWidth="7" />
      {[20, 54, 88, 122, 156].map((x) => <rect key={x} x={x} y="-90" width="26" height="33" fill="var(--color-cobalt)" />)}
      <rect x="-2" y="-16" width="204" height="9" fill="var(--color-night)" />
      {[50, 150].map((x) => <g key={x}><circle cx={x} cy="-5" r="13" fill="var(--color-night)" /><circle cx={x} cy="-5" r="5" fill="var(--color-sky)" /></g>)}
      <text x="100" y="-25" textAnchor="middle" fontSize="19" fontWeight="700" fill="var(--color-night)">28 Graça</text>
    </g>
  )
}

/**
 * Lisbon painted across a wall of tiles, the way old azulejo panels do it.
 * `progress` (0 to 1) drives the tram along the street.
 */
export default function Lisbon({ progress, className = '' }) {
  const x = useTransform(progress, [0, 1], [120, 1230])
  const y = useTransform(x, (v) => street(v + 100))
  const sun = useTransform(progress, [0, 1], [150, 90])
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Lisbon painted on tiles: houses on a hill, the red bridge over the river, and a yellow tram going by" className={className}>
      <rect width={W} height={H} fill="var(--color-glaze)" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M0 ${20 + i * 27} H${W}`} stroke="var(--color-wash)" strokeWidth={13 - i * 1.3} />)}
      <motion.circle cx="1180" cy={sun} r="50" fill="var(--color-lemon)" />
      {/* far bank */}
      <path d="M820 372 C960 338 1080 352 1210 344 S1460 324 1600 336 V400 H820 Z" fill="var(--color-sky)" />
      {/* river */}
      <rect x="700" y="372" width="900" height="200" fill="var(--color-cobalt)" />
      <g className="river" stroke="var(--color-sky)" strokeWidth="4" fill="none">
        {[398, 424, 452, 482].map((v) => <path key={v} d={wave(v)} transform="translate(-80 0)" />)}
      </g>
      {/* the bridge */}
      <g fill="none" stroke="var(--color-brick)">
        <path d="M780 330 H1600" strokeWidth="9" />
        <path d="M780 330 Q900 300 1010 170 Q1200 372 1390 170 Q1500 300 1600 330" strokeWidth="5" />
        {Array.from({ length: 17 }, (_, i) => {
          const hx = 1032 + i * 21
          const u = (hx - 1010) / 380
          return <path key={hx} d={`M${hx} ${170 * (1 - u) ** 2 + 2 * 372 * u * (1 - u) + 170 * u * u} V330`} strokeWidth="2.5" />
        })}
        {[1010, 1390].map((tx) => <path key={tx} d={`M${tx - 12} 420 V160 M${tx + 12} 420 V160 M${tx - 12} 200 h24 M${tx - 12} 250 h24 M${tx - 12} 300 h24`} strokeWidth="7" />)}
      </g>
      {/* castle */}
      <path d="M330 132 V66 h14 v12 h12 V66 h14 v12 h12 V66 h14 v32 h60 V84 h12 v10 h10 V84 h12 v10 h10 V84 h14 V136 Z" fill="var(--color-cobalt)" />
      {/* houses */}
      {houses.map((b) => (
        <g key={b.n}>
          <rect x={b.x} y={b.y} width={b.w} height={b.h} fill={b.tint} stroke="var(--color-cobalt)" strokeWidth="2.5" />
          <path d={`M${b.x - 3} ${b.y} L${b.x + b.w * 0.24} ${b.y - b.roof} H${b.x + b.w * 0.76} L${b.x + b.w + 3} ${b.y} Z`} fill="var(--color-cobalt)" />
          {Array.from({ length: b.floors * 2 }, (_, i) => (
            <rect key={i} x={b.x + b.w * (i % 2 ? 0.6 : 0.18)} y={b.y + 13 + Math.floor(i / 2) * 25} width={b.w * 0.2} height="14" fill={rand(b.n + i * 3) > 0.9 ? 'var(--color-lemon)' : 'var(--color-cobalt)'} />
          ))}
        </g>
      ))}
      {/* street */}
      <path d={`M0 ${street(0)} L${W} ${street(W)} V${H} H0 Z`} fill="var(--color-night)" />
      <path d={`M0 ${street(0) + 3} L${W} ${street(W) + 3}`} stroke="var(--color-sky)" strokeWidth="4" />
      <motion.g style={{ x, y }}><g transform="rotate(-2.9)"><Tram /></g></motion.g>
      {/* grout */}
      <g stroke="var(--color-night)" strokeOpacity=".16">
        {Array.from({ length: 19 }, (_, i) => <path key={i} d={`M${(i + 1) * 80} 0 V${H}`} />)}
        {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M0 ${(i + 1) * 80} H${W}`} />)}
      </g>
    </svg>
  )
}
