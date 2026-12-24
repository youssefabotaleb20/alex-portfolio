import { useRef } from 'react'
import { useReducedMotion, useScroll, useSpring, useMotionValue } from 'framer-motion'
import Lisbon from '../art/Lisbon'
import { TileBorder } from '../art/Motif'

export default function About() {
  const panel = useRef(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: panel, offset: ['start end', 'end start'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 60, damping: 22 })
  const parked = useMotionValue(0.45)

  return (
    <section id="about" className="pt-24 md:pt-40">
      <div ref={panel}>
        <TileBorder />
        <Lisbon progress={still ? parked : smooth} className="block h-[min(70svh,460px)] w-full md:h-[min(78svh,660px)]" />
        <TileBorder />
      </div>
      <div className="wrap grid gap-8 pt-16 md:grid-cols-[1.1fr_1fr] md:gap-20 md:pt-24">
        <h2>The city is my design system</h2>
        <div className="max-w-[56ch] space-y-5 text-lg md:text-xl md:leading-[1.5]">
          <p>Lisbon covers whole buildings with one small tile, repeated and turned. It's cheap, it's easy to repair, and from across the street it looks like someone planned every centimetre.</p>
          <p>I try to write software the same way: a few small parts that are easy to test, put together carefully. I've done that for eight years, in finance, developer tools and live collaboration.</p>
        </div>
      </div>
    </section>
  )
}
