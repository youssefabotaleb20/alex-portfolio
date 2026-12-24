import { useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useCanvas } from '../lib/useCanvas'
import { C } from '../lib/palette'
import { SIZE } from '../art/scenes'

const N = 8
const clamp = (v) => Math.min(1, Math.max(0, v))

/**
 * A square panel of 8 x 8 tiles showing one scene at a time. `index` is a motion value over
 * `scenes`: between two whole numbers the tiles turn over one by one, starting top left.
 */
export default function TilePanel({ scenes, index, options, label, className = '' }) {
  const still = useReducedMotion()
  const buffers = useRef([])
  const mem = useRef({ on: 1, flow: 0, last: 0 })

  const ref = useCanvas((ctx, w, h, t) => {
    const m = mem.current
    const dt = Math.min(0.05, t - m.last)
    m.last = t
    const target = options?.closed === false ? 0 : 1
    m.on = still ? target : m.on + (target - m.on) * Math.min(1, dt * 16)
    if (Math.abs(target - m.on) < 0.01) m.on = target
    if (m.on > 0.95) m.flow += dt

    const v = Math.min(scenes.length - 1, Math.max(0, index.get()))
    const a = Math.floor(v)
    const part = v - a
    const px = ctx.canvas.width
    const paint = (slot, scene) => {
      const b = (buffers.current[slot] ??= document.createElement('canvas'))
      if (b.width !== px) b.width = b.height = px
      const c = b.getContext('2d')
      c.setTransform(px / SIZE, 0, 0, px / SIZE, 0, 0)
      scene(c, still ? 2.6 : t, { on: m.on, flow: m.flow })
      return b
    }
    const front = paint(0, scenes[a])
    const back = part > 0 ? paint(1, scenes[a + 1]) : null

    const s = w / N
    const q = px / N
    ctx.fillStyle = C.grout
    ctx.fillRect(0, 0, w, h)
    if (!back) ctx.drawImage(front, 0, 0, w, h)
    else {
      for (let y = 0; y < N; y++) {
        for (let x = 0; x < N; x++) {
          const turn = clamp(part * 2.2 - ((x + y) / (2 * N - 2)) * 1.2)
          const width = Math.abs(Math.cos(turn * Math.PI)) * s
          ctx.drawImage(turn < 0.5 ? front : back, x * q, y * q, q, q, x * s + (s - width) / 2, y * s, width, s)
        }
      }
    }
    // grout
    ctx.fillStyle = 'rgba(18,33,90,.13)'
    for (let i = 1; i < N; i++) { ctx.fillRect(i * s - 0.5, 0, 1, h); ctx.fillRect(0, i * s - 0.5, w, 1) }
  }, { still })

  // With reduced motion nothing loops, so the panel is remounted by its parent when its scene changes.
  return <canvas ref={ref} role="img" aria-label={label} className={`block aspect-square w-full ${className}`} />
}
