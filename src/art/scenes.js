import { C, FONT } from '../lib/palette'

/**
 * One animated drawing per project, each in a 480 x 480 box (8 x 8 tiles of 60).
 * A scene is a function (ctx, seconds, options) and must paint its whole box.
 */
export const SIZE = 480
const TAU = Math.PI * 2
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ease = (t) => t * t * (3 - 2 * t)
/** Repeatable pseudo-random number in 0..1 from an integer. */
const rand = (n) => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v) }

const fill = (ctx, color) => { ctx.fillStyle = color; ctx.fillRect(0, 0, SIZE, SIZE) }
const disc = (ctx, x, y, r, color) => { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); ctx.fill() }
const text = (ctx, s, x, y, size, color, weight = 600, align = 'left') => {
  ctx.font = `${weight} ${size}px ${FONT}`
  ctx.textAlign = align
  ctx.fillStyle = color
  ctx.fillText(s, x, y)
}

export function blank(ctx) { fill(ctx, C.wash) }

/* Nebula Pay: coins ride from senders on the left to receivers on the right. */
const LANES = [60, 180, 300]
const ROUTES = [[0, 1], [1, 0], [2, 2], [0, 2], [2, 1], [1, 2], [2, 0]]
const track = (a, b) => [90, LANES[a] + 30, 240, LANES[a] + 30, 240, LANES[b] + 30, 390, LANES[b] + 30]
const bez = (p, t, o) => { const u = 1 - t; return u ** 3 * p[o] + 3 * u * u * t * p[2 + o] + 3 * u * t * t * p[4 + o] + t ** 3 * p[6 + o] }

export function nebula(ctx, t) {
  fill(ctx, C.cobalt)
  ctx.lineWidth = 14
  ctx.strokeStyle = '#3c62cf'
  ROUTES.forEach(([a, b]) => {
    const p = track(a, b)
    ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.bezierCurveTo(...p.slice(2)); ctx.stroke()
  })
  const hits = [0, 0, 0]
  ROUTES.forEach(([a, b], i) => {
    const p = track(a, b)
    for (let k = 0; k < 2; k++) {
      const u = (t * (0.24 + rand(i) * 0.1) + rand(i * 7 + k) * 0.4 + k * 0.5) % 1
      const e = ease(u)
      disc(ctx, bez(p, e, 0), bez(p, e, 1), 11, C.lemon)
      if (u > 0.93) hits[b] = Math.max(hits[b], Math.sin(((u - 0.93) / 0.07) * Math.PI))
    }
  })
  LANES.forEach((y, i) => {
    ctx.fillStyle = C.glaze
    ctx.fillRect(30, y, 60, 60)
    disc(ctx, 60, y + 30, 14, C.sky)
    const g = hits[i] * 7
    ctx.fillStyle = C.glaze
    ctx.fillRect(390 - g, y - g, 60 + g * 2, 60 + g * 2)
    disc(ctx, 420, y + 30, 14 + g, C.lemon)
  })
  const total = 48213907 + Math.floor(t * 1730)
  text(ctx, `€${total.toLocaleString('en-GB')}`, 30, 432, 46, C.glaze, 700)
  text(ctx, 'settled today', 450, 430, 19, C.wash, 500, 'right')
}

/* Codeflow: two people type in one file. */
const CODE = [
  ['fn merge(a: Op, b: Op) -> Doc {'],
  ['  let mut doc = Doc::new();'],
  ['  doc.apply(&a);', 'Inês', C.lemon, 0],
  ['  doc.apply(&b.rebase(&a));', 'Tom', C.sky, 1.1],
  ['  doc'],
  ['}'],
]
export function codeflow(ctx, t) {
  fill(ctx, C.night)
  ctx.textAlign = 'left'
  CODE.forEach(([line, who, color, late], i) => {
    const y = 92 + i * 60
    ctx.font = '500 21px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'
    ctx.fillStyle = '#5468b0'
    ctx.fillText(String(i + 1), 24, y)
    let shown = line
    if (who) {
      // Type, rest, delete, repeat. The indent never goes away.
      const c = (t + 2.2 - late) % 9
      const share = c < 3 ? c / 3 : c < 7.4 ? 1 : 1 - (c - 7.4) / 1.6
      shown = line.slice(0, 2 + Math.round((line.length - 2) * clamp(share)))
    }
    ctx.fillStyle = who ? C.glaze : C.sky
    ctx.fillText(shown, 58, y)
    if (!who) return
    const x = 58 + ctx.measureText(shown).width + 2
    ctx.fillStyle = color
    ctx.fillRect(x, y - 21, 3, 29)
    ctx.font = `700 15px ${FONT}`
    const w = ctx.measureText(who).width + 14
    ctx.fillRect(x, y - 41, w, 21)
    ctx.fillStyle = C.night
    ctx.fillText(who, x + 7, y - 25)
  })
}

/* Orbit Analytics: a week of traffic. The busiest slot is yellow. */
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const HOURS = ['00', '04', '08', '12', '16', '20']
const volume = (week, d, h) => {
  const day = d > 4 ? 0.55 : 1
  const curve = [0.12, 0.1, 0.62, 0.9, 0.82, 0.45][h]
  return clamp(curve * day * (0.6 + rand(week * 97 + d * 13 + h * 5) * 0.55), 0.08, 1)
}
export function orbit(ctx, t) {
  fill(ctx, C.wash)
  const week = Math.floor(t / 4)
  const values = []
  DAYS.forEach((_, d) => HOURS.forEach((__, h) => {
    const m = ease(clamp((t % 4) * 1.4 - (d + h) * 0.09))
    values.push([d, h, volume(week, d, h) * (1 - m) + volume(week + 1, d, h) * m])
  }))
  const top = Math.max(...values.map((v) => v[2]))
  DAYS.forEach((d, i) => text(ctx, d, 90 + i * 60, 44, 17, C.night, 600, 'center'))
  HOURS.forEach((h, i) => text(ctx, h, 30, 96 + i * 66, 17, C.night, 600, 'center'))
  values.forEach(([d, h, v]) => disc(ctx, 90 + d * 60, 90 + h * 66, 5 + v * 24, v === top ? C.lemon : C.cobalt))
}

/* Sentinel: good requests pass through the wall, bad ones bounce off. */
const WALL = 270
export function sentinel(ctx, t) {
  fill(ctx, C.glaze)
  ctx.fillStyle = C.wash
  ctx.fillRect(WALL + 30, 0, SIZE, SIZE)
  const glow = Array(8).fill(0)
  const passed = []
  for (let lane = 0; lane < 8; lane++) {
    const y = lane * 60 + 30
    for (let k = 0; k < 2; k++) {
      const clock = t * (0.2 + rand(lane) * 0.09) + rand(lane * 5) + k * 0.5
      const n = Math.floor(clock)
      const u = clock - n
      const bad = rand(n * 17 + lane * 31 + k * 7) < 0.32
      if (!bad) { passed.push([-20 + u * 520, y]); continue }
      const hit = 0.5
      const back = clamp((u - hit) / 0.22)
      const x = u < hit ? -20 + (u / hit) * (WALL + 8) : WALL - 12 - ease(back) * 70
      ctx.save()
      ctx.globalAlpha = 1 - back
      ctx.translate(x, y)
      ctx.rotate(back * 2.4)
      ctx.fillStyle = C.brick
      ctx.fillRect(-11, -11, 22, 22)
      ctx.restore()
      if (u > hit) glow[lane] = Math.max(glow[lane], 1 - back)
    }
  }
  for (let lane = 0; lane < 8; lane++) {
    ctx.fillStyle = C.night
    ctx.fillRect(WALL, lane * 60 + 1, 30, 58)
    ctx.globalAlpha = glow[lane]
    ctx.fillStyle = C.brick
    ctx.fillRect(WALL, lane * 60 + 1, 30, 58)
    ctx.globalAlpha = 1
  }
  passed.forEach(([x, y]) => disc(ctx, x, y, 11, x > WALL - 10 && x < WALL + 40 ? C.lemon : C.cobalt))
}

/* Circuit Lab: `on` is the switch, 0 (open) to 1 (closed). */
export function circuit(ctx, t, { on = 1, flow = t } = {}) {
  fill(ctx, C.lemon)
  const [l, r, u, d] = [90, 390, 120, 360]
  const lit = on > 0.95 ? 1 : 0
  if (lit) disc(ctx, 390, 240, 78 + Math.sin(t * 5) * 2, '#fbe08a')
  ctx.strokeStyle = C.night
  ctx.lineWidth = 9
  ctx.lineCap = 'butt'
  ctx.lineJoin = 'miter'
  ctx.beginPath()
  ctx.moveTo(210, u); ctx.lineTo(l, u); ctx.lineTo(l, 222)
  ctx.moveTo(l, 258); ctx.lineTo(l, d); ctx.lineTo(180, d)
  ctx.moveTo(300, d); ctx.lineTo(r, d); ctx.lineTo(r, 285)
  ctx.moveTo(r, 195); ctx.lineTo(r, u); ctx.lineTo(300, u)
  ctx.stroke()
  // battery
  ctx.fillStyle = C.night
  ctx.fillRect(l - 42, 214, 84, 9)
  ctx.fillRect(l - 22, 254, 44, 15)
  text(ctx, '+', l + 56, 214, 28, C.night, 700, 'center')
  // resistor
  ctx.beginPath()
  ctx.moveTo(180, d)
  for (let i = 0; i < 6; i++) ctx.lineTo(190 + i * 20, d + (i % 2 ? 22 : -22))
  ctx.lineTo(300, d)
  ctx.stroke()
  // current
  if (lit) {
    const loop = 2 * (r - l) + 2 * (d - u)
    for (let i = 0; i < 18; i++) {
      let p = (flow * 70 + (i * loop) / 18) % loop
      let x, y
      if (p < r - l) [x, y] = [l + p, u]
      else if ((p -= r - l) < d - u) [x, y] = [r, u + p]
      else if ((p -= d - u) < r - l) [x, y] = [r - p, d]
      else [x, y] = [l, d - (p - (r - l))]
      const inPart = (x === l && Math.abs(y - 240) < 34) || (x === r && Math.abs(y - 240) < 48) || (y === d && Math.abs(x - 240) < 64) || (y === u && Math.abs(x - 255) < 60)
      if (!inPart) { disc(ctx, x, y, 9, C.night); disc(ctx, x, y, 6, C.glaze) }
    }
  }
  // switch
  ctx.save()
  ctx.translate(210, u)
  ctx.rotate(-(1 - on) * 0.6)
  ctx.fillStyle = C.brick
  ctx.fillRect(0, -6, 92, 12)
  ctx.restore()
  disc(ctx, 210, u, 11, C.night)
  disc(ctx, 300, u, 11, C.night)
  // lamp
  disc(ctx, r, 240, 47, C.night)
  disc(ctx, r, 240, 38, lit ? C.glaze : '#5a69a0')
  ctx.strokeStyle = lit ? C.lemon : C.night
  ctx.lineWidth = 7
  ctx.beginPath()
  ctx.moveTo(r - 26, 266); ctx.lineTo(r - 12, 218); ctx.lineTo(r, 254); ctx.lineTo(r + 12, 218); ctx.lineTo(r + 26, 266)
  ctx.stroke()
  text(ctx, lit ? '0.42 A' : '0 A', 240, 440, 30, C.night, 700, 'center')
}

export const SCENES = { nebula, codeflow, orbit, sentinel, circuit }
