import { useEffect, useRef } from 'react'

/**
 * Runs `draw(ctx, width, height, seconds)` every frame while the canvas is on screen.
 * With reduced motion it draws once per resize (and once fonts are ready) instead of looping.
 * `draw` is read from a ref, so it can close over fresh props without restarting the loop.
 */
export function useCanvas(draw, { still = false } = {}) {
  const ref = useRef(null)
  const latest = useRef(draw)
  useEffect(() => { latest.current = draw })

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let raf = 0
    let visible = false
    let alive = true
    let w = 0
    let h = 0

    const paint = (ms) => {
      if (!w) return
      const dpr = canvas.width / w
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      latest.current(ctx, w, h, ms / 1000)
    }
    const loop = (ms) => { paint(ms); raf = requestAnimationFrame(loop) }
    const sync = () => {
      cancelAnimationFrame(raf)
      if (!alive || !visible) return
      raf = requestAnimationFrame(still ? paint : loop)
    }
    const size = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      paint(performance.now())
    })
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync() })
    size.observe(canvas)
    seen.observe(canvas)
    document.fonts?.ready.then(sync)
    return () => { alive = false; cancelAnimationFrame(raf); size.disconnect(); seen.disconnect() }
  }, [still])

  return ref
}
