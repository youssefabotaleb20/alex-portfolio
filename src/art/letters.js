/**
 * The name, set in tiles. Each character is one tile:
 *   #        solid
 *   q w      solid with the top-left / top-right corner rounded off
 *   a s      solid with the bottom-left / bottom-right corner rounded off
 *   l r      cut along the diagonal: the bottom-left / bottom-right half is missing
 */
const GLYPHS = {
  A: ['q#w', '#.#', '###', '#.#', '#.#'],
  L: ['#..', '#..', '#..', '#..', 'a##'],
  E: ['q##', '#..', '##.', '#..', 'a##'],
  X: ['#.#', 'a#s', '.#.', 'q#w', '#.#'],
  R: ['##w', '#.#', '##s', '#.#', '#.#'],
  I: ['#', '#', '#', '#', '#'],
  V: ['#.#', '#.#', '#.#', '#.#', 'l#r'],
}

/** Returns [{ x, y, shape }] for a word, with its top-left tile at (0, 0). */
export function setWord(word) {
  const cells = []
  let left = 0
  for (const ch of word) {
    const rows = GLYPHS[ch]
    rows.forEach((row, y) => [...row].forEach((shape, x) => shape !== '.' && cells.push({ x: left + x, y, shape })))
    left += rows[0].length + 1
  }
  return cells
}

/** Path of a letter tile of size s at the origin. */
export function traceTile(ctx, shape, s) {
  ctx.beginPath()
  if (shape === '#') ctx.rect(0, 0, s, s)
  else if (shape === 'l' || shape === 'r') {
    ctx.moveTo(0, 0)
    ctx.lineTo(s, 0)
    ctx.lineTo(shape === 'l' ? s : 0, s)
    ctx.closePath()
  } else {
    // The disc's centre sits in the corner opposite the rounded one.
    const [cx, cy, from] = { q: [s, s, Math.PI], w: [0, s, -Math.PI / 2], s: [0, 0, 0], a: [s, 0, Math.PI / 2] }[shape]
    ctx.moveTo(cx, cy)
    ctx.arc(cx, cy, s, from, from + Math.PI / 2)
    ctx.closePath()
  }
}
