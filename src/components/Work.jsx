import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import TilePanel from './TilePanel'
import { projects } from '../data/alex'
import { blank, SCENES } from '../art/scenes'
import { useMedia } from '../lib/useMedia'

const all = projects.map((p) => SCENES[p.id])

function Details({ p, closed, onSwitch }) {
  return (
    <>
      <h3 className="text-[2.6rem] font-bold leading-none tracking-[-0.03em] md:text-[clamp(3rem,5vw,4.5rem)]">{p.name}</h3>
      <p className="mt-5 max-w-[46ch] text-lg md:text-xl md:leading-[1.5]">{p.text}</p>
      <dl className="mt-6 grid max-w-md grid-cols-[auto_1fr] gap-x-5 gap-y-1.5">
        <dt className="text-night/70">Year</dt><dd className="font-semibold">{p.year}</dd>
        <dt className="text-night/70">Built with</dt><dd className="font-semibold">{p.tools.join(', ')}</dd>
      </dl>
      {p.id === 'circuit' && (
        <button type="button" onClick={onSwitch} className="btn mt-7 bg-night text-glaze hover:bg-cobalt">{closed ? 'Open the switch' : 'Close the switch'}</button>
      )}
    </>
  )
}

/** Wide screens: the text scrolls, one panel stays and turns its tiles over between projects. */
function Pinned({ closed, onSwitch }) {
  const list = useRef(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: list, offset: ['start start', 'end end'] })
  // Hold on each project, then turn over in the middle of the way to the next one.
  const index = useTransform(scrollYProgress, (v) => {
    const f = v * (projects.length - 1)
    const i = Math.floor(f)
    const part = Math.min(1, Math.max(0, (f - i - 0.28) / 0.44))
    return still ? Math.round(f) : i + part
  })
  const [current, setCurrent] = useState(0)
  useMotionValueEvent(index, 'change', (v) => setCurrent(Math.round(v)))

  return (
    <div className="grid grid-cols-[1fr_min(48%,calc(100svh-9rem))] gap-16 -mt-20">
      <div ref={list}>
        {projects.map((p) => (
          <article key={p.id} className="flex h-[100svh] flex-col items-start justify-center pt-16">
            <Details p={p} closed={closed} onSwitch={onSwitch} />
          </article>
        ))}
      </div>
      <div className="sticky top-0 flex h-[100svh] items-center pt-16">
        <TilePanel key={still ? `${current}-${closed}` : 'panel'} scenes={all} index={index} options={{ closed }} label={projects[current].alt} />
      </div>
    </div>
  )
}

/** Phones: every project has its own panel, laid tile by tile when it comes into view. */
function Stacked({ p, closed, onSwitch }) {
  const ref = useRef(null)
  const still = useReducedMotion()
  const seen = useInView(ref, { once: true, amount: 0.35 })
  const index = useMotionValue(still ? 1 : 0)
  useEffect(() => {
    if (!seen || still) return
    const run = animate(index, 1, { duration: 1.1, ease: 'linear' })
    return () => run.stop()
  }, [seen, still, index])
  return (
    <article>
      <div ref={ref} className="-mx-5 mb-7 md:mx-0">
        <TilePanel key={still ? `${closed}` : 'panel'} scenes={[blank, SCENES[p.id]]} index={index} options={{ closed }} label={p.alt} />
      </div>
      <Details p={p} closed={closed} onSwitch={onSwitch} />
    </article>
  )
}

export default function Work() {
  const wide = useMedia('(min-width: 64rem)')
  const [closed, setClosed] = useState(true)
  const shared = { closed, onSwitch: () => setClosed((c) => !c) }
  return (
    <section id="work" className="wrap pt-20 md:pt-32">
      <h2 className="max-w-[14ch]">Five things I built and still like</h2>
      {wide ? <Pinned {...shared} /> : (
        <div className="mt-12 grid gap-20">{projects.map((p) => <Stacked key={p.id} p={p} {...shared} />)}</div>
      )}
    </section>
  )
}
