import { useState } from 'react'
import { tools } from '../data/alex'

// The rings around the middle of every group of four tiles: colour and size.
const RINGS = [['bg-cobalt', 62], ['bg-glaze', 44], ['bg-lemon', 26]]

function ToolTile({ tool, i, open, setOpen }) {
  const x = i % 4
  const y = Math.floor(i / 4)
  const right = x % 2 === 0
  const down = y % 2 === 0
  // The name sits in the corner the drawing leaves empty.
  const place = `${right ? 'left-0 text-left' : 'right-0 text-right'} ${down ? 'top-0' : 'bottom-0'}`
  return (
    <button
      type="button"
      aria-pressed={open}
      aria-label={`${tool.name}, used in ${tool.usedIn.join(' and ')}`}
      onClick={(e) => setOpen(open && e.nativeEvent.pointerType !== 'mouse' ? null : tool.name)}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(tool.name)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(null)}
      className="flip relative aspect-square"
    >
      <span className="flip-in absolute inset-0 block">
        <span className="flip-face absolute inset-0 block overflow-hidden bg-glaze">
          {RINGS.map(([color, size]) => (
            <span
              key={color}
              className={`absolute rounded-full ${color}`}
              style={{ width: `${size}%`, height: `${size}%`, [right ? 'right' : 'left']: `${-size / 2}%`, [down ? 'bottom' : 'top']: `${-size / 2}%` }}
            />
          ))}
          <span className={`absolute p-2 text-[clamp(0.72rem,1.9vw,1.45rem)] font-bold leading-tight tracking-[-0.02em] md:p-4 ${place}`}>{tool.name}</span>
        </span>
        <span className="flip-face absolute inset-0 flex flex-col justify-end bg-cobalt p-2 text-left text-[clamp(0.7rem,1.45vw,1.1rem)] font-semibold leading-tight text-glaze [transform:rotateY(180deg)] md:p-4">
          {tool.usedIn.map((n) => <span key={n} className="block">{n}</span>)}
        </span>
      </span>
    </button>
  )
}

export default function Tools() {
  const [open, setOpen] = useState(null)
  return (
    <section id="tools" className="wrap grid items-end gap-10 pt-28 md:pt-44 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
      <div className="lg:sticky lg:bottom-10">
        <h2>Tools, and where I used them</h2>
        <p className="mt-6 max-w-[38ch] text-lg">Turn a tile over to see which projects it went into.</p>
      </div>
      <div className="-mx-5 grid grid-cols-4 gap-px border border-grout bg-grout md:mx-0">
        {tools.map((t, i) => <ToolTile key={t.name} tool={t} i={i} open={open === t.name} setOpen={setOpen} />)}
      </div>
    </section>
  )
}
