import { useState } from 'react'
import TileWall from './TileWall'
import { RULES } from '../art/motif'

export default function Hero() {
  const [rule, setRule] = useState(0)
  const next = () => setRule((r) => (r + 1) % RULES.length)

  return (
    <section id="top" className="flex min-h-[100svh] flex-col pt-16">
      <h1 className="sr-only">Alex Rivera, software engineer in Lisbon</h1>
      <div className="relative min-h-[340px] flex-1 basis-0">
        <div className="absolute inset-0"><TileWall rule={rule} onChange={next} /></div>
      </div>
      <div className="wrap grid gap-6 py-7 md:grid-cols-[1fr_auto] md:items-end md:gap-16 md:py-9">
        <div>
          <p className="max-w-[34ch] text-2xl font-medium leading-[1.2] tracking-[-0.01em] md:text-[2rem]">
            Software engineer in Lisbon. I build payment systems, editors and dashboards.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#work" className="btn bg-cobalt text-glaze hover:bg-night">See the work</a>
            <a href="#contact" className="btn border-2 border-cobalt text-cobalt hover:bg-wash">Get in touch</a>
          </div>
        </div>
        <div className="flex items-center justify-between gap-5 border-t border-grout pt-5 md:block md:border-0 md:pt-0 md:text-right">
          <p className="text-sm leading-snug text-night/75">
            One tile, repeated. Quarter turns at (x, y):
            <code key={rule} className="mt-0.5 block text-base font-semibold text-night">{RULES[rule].code}</code>
          </p>
          <button type="button" onClick={next} className="link shrink-0 py-3 text-sm md:pb-0">Change the pattern</button>
        </div>
      </div>
    </section>
  )
}
