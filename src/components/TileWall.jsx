import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { C } from '../lib/palette'
import { motifSprite, RULES } from '../art/motif'
import { setWord, traceTile } from '../art/letters'

const NAME = [...setWord('ALEX'), ...setWord('RIVERA').map((c) => ({ ...c, y: c.y + 6 }))]
const NAME_W = 21
const NAME_H = 11
const LAY = 0.42 // seconds for one tile to be laid
const TURN = 0.55 // seconds for one tile to turn

const clamp = (v) => Math.min(1, Math.max(0, v))
const outBack = (t) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2
const inOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

/**
 * Where everything goes. The name uses small tiles; pattern tiles are the same size on wide
 * screens and twice as big on phones, so the drawing on them stays readable.
 */
function layout(w, h) {
  const phone = w < 700
  const s = phone ? w / 24 : Math.min(w / 25, h / 13)
  const p = phone ? s * 2 : s
  const cols = Math.ceil(w / p)
  const rows = Math.ceil(h / p)
  const k = p / s
  // Blank field around the name, in small tiles.
  const field = phone
    ? { x: 0, y: Math.max(0, Math.floor((h / s - 14) / 2 / k)) * k, w: 24, h: 14 }
    : { x: 1, y: Math.max(0, Math.floor((h / s - 13) / 2)), w: 23, h: 13 }
  return { s, p, k, cols, rows, field, nx: field.x + 1 + (phone ? 0.5 : 0), ny: field.y + 1 + (phone ? 0.5 : 0) }
}

export default function TileWall({ rule, onChange }) {
  const ref = useRef(null)
  const still = useReducedMotion()
  const api = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const start = performance.now() / 1000
    let L, sprite, tiles, letters, raf = 0, w = 0, h = 0, current = 0, laid = still

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      L = layout(w, h)
      sprite = motifSprite(L.p * dpr)
      const { field: f, k, cols, rows } = L
      tiles = []
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const blank = x * k >= f.x && x * k < f.x + f.w && y * k >= f.y && y * k < f.y + f.h
          const turns = RULES[current].turns(x, y)
          tiles.push({ x, y, blank, from: turns, to: turns, at: -9, lay: (x + y) * 0.022 * k })
        }
      }
      letters = NAME.map((c) => ({ ...c, at: -9, lay: 0.55 + c.x * 0.028 + c.y * 0.02 }))
      kick()
    }

    const frame = () => {
      const now = performance.now() / 1000
      const t = now - start
      const { s, p } = L
      let busy = false
      ctx.fillStyle = C.grout
      ctx.fillRect(0, 0, w, h)
      for (const q of tiles) {
        const a = laid ? 1 : clamp((t - q.lay) / LAY)
        if (a < 1) busy = true
        if (a <= 0) continue
        const b = clamp((now - q.at) / TURN)
        if (b < 1) busy = true
        const size = (p - 1) * (a < 1 ? outBack(a) : 1) * (b < 1 && !q.blank ? 1 - 0.3 * Math.sin(b * Math.PI) : 1)
        ctx.save()
        ctx.translate((q.x + 0.5) * p, (q.y + 0.5) * p)
        if (q.blank) {
          ctx.fillStyle = C.glaze
          ctx.fillRect(-size / 2, -size / 2, size, size)
        } else {
          ctx.rotate((q.from + (q.to - q.from) * inOut(b)) * (Math.PI / 2))
          ctx.drawImage(sprite, -size / 2, -size / 2, size, size)
        }
        ctx.restore()
      }
      ctx.fillStyle = C.cobalt
      for (const q of letters) {
        const a = laid ? 1 : clamp((t - q.lay) / LAY)
        if (a < 1) busy = true
        if (a <= 0) continue
        const b = clamp((now - q.at) / TURN)
        if (b < 1) busy = true
        // A letter tile flips over like a page: its width closes and opens again.
        const flip = Math.abs(Math.cos(inOut(b) * Math.PI)) * (a < 1 ? Math.sin((a * Math.PI) / 2) : 1)
        ctx.save()
        ctx.translate((L.nx + q.x + 0.5) * s, (L.ny + q.y + 0.5) * s)
        ctx.scale(flip, 1)
        ctx.translate(-s / 2, -s / 2)
        traceTile(ctx, q.shape, s - 1)
        ctx.fill()
        ctx.restore()
      }
      if (!busy) laid = true
      raf = busy ? requestAnimationFrame(frame) : 0
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame) }

    api.current = {
      /** Turns every tile to the new rule, spreading out from (px, py). */
      apply(next, px = w, py = h) {
        if (next === current) return
        current = next
        const now = performance.now() / 1000
        for (const q of tiles) {
          if (q.blank) continue
          q.from = q.to
          q.to = RULES[next].turns(q.x, q.y)
          if (q.to === q.from) q.to += 4 // still turns, so the wave has no holes
          q.at = still ? -9 : now + Math.hypot((q.x + 0.5) * L.p - px, (q.y + 0.5) * L.p - py) / 1500
        }
        for (const q of letters) {
          q.at = still ? -9 : now + Math.hypot((L.nx + q.x) * L.s - px, (L.ny + q.y) * L.s - py) / 1500
        }
        kick()
      },
    }

    const size = new ResizeObserver(build)
    size.observe(canvas)
    return () => { cancelAnimationFrame(raf); size.disconnect() }
  }, [still])

  const origin = useRef([])
  useEffect(() => { api.current.apply(rule, ...origin.current); origin.current = [] }, [rule])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="block h-full w-full cursor-pointer"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        origin.current = [e.clientX - r.left, e.clientY - r.top]
        onChange()
      }}
    />
  )
}
