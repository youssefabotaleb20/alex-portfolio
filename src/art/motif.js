import { C } from '../lib/palette'

/**
 * The one tile the whole site is made of, drawn in a 100 x 100 box.
 * On its own it means nothing; four of them turned around a corner make a rosette.
 */
export const MOTIF = [
  ['M100 34 A66 66 0 0 0 34 100 H100 Z', 'cobalt'],
  ['M100 52 A48 48 0 0 0 52 100 H100 Z', 'glaze'],
  ['M100 72 A28 28 0 0 0 72 100 H100 Z', 'lemon'],
  ['M0 0 C34 4 50 20 52 52 C20 50 4 34 0 0 Z', 'cobalt'],
  ['M100 0 V20 A20 20 0 0 1 80 0 Z', 'sky'],
  ['M0 100 V80 A20 20 0 0 1 20 100 Z', 'sky'],
]

export function motifSprite(px) {
  const c = document.createElement('canvas')
  c.width = c.height = Math.max(1, Math.ceil(px))
  const ctx = c.getContext('2d')
  ctx.scale(c.width / 100, c.width / 100)
  ctx.fillStyle = C.glaze
  ctx.fillRect(0, 0, 100, 100)
  MOTIF.forEach(([d, fill]) => { ctx.fillStyle = C[fill]; ctx.fill(new Path2D(d)) })
  return c
}

/** Each rule turns a tile by `turns(x, y)` quarter turns. `code` is shown to the visitor. */
export const RULES = [
  { code: '(x & 1) ^ 3 * (y & 1)', turns: (x, y) => (x & 1) ^ (3 * (y & 1)) },
  { code: '(x + y) % 4', turns: (x, y) => (x + y) % 4 },
  { code: '(x * y) % 4', turns: (x, y) => (x * y) % 4 },
  { code: '(x ^ y) % 4', turns: (x, y) => (x ^ y) % 4 },
  { code: '(x * x + y) % 4', turns: (x, y) => (x * x + y) % 4 },
]
