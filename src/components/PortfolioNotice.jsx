import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Motif } from '../art/Motif'
import { PORTFOLIO_URL } from '../lib/palette'

const KEY = 'alex-notice'
const seen = () => { try { return sessionStorage.getItem(KEY) === '1' } catch { return false } }

/**
 * Tells visitors this is a portfolio project, once per browser session, after the wall is laid.
 * The footer repeats it. A native <dialog>, so focus, Escape and the backdrop come for free.
 */
export default function PortfolioNotice() {
  const ref = useRef(null)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (seen()) return
    const id = setTimeout(() => setOpen(true), 2600)
    return () => clearTimeout(id)
  }, [])
  useEffect(() => {
    if (!open) return
    ref.current.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => { document.documentElement.style.overflow = '' }
  }, [open])
  const close = () => {
    try { sessionStorage.setItem(KEY, '1') } catch { /* storage blocked: it shows again next load */ }
    setOpen(false)
  }
  if (!open) return null
  return (
    <dialog ref={ref} aria-labelledby="notice-title" onClose={close} onClick={(e) => e.target === ref.current && close()} className="notice m-auto w-[min(520px,calc(100vw-2.5rem))] bg-glaze p-0 text-night">
      <div className="grid grid-cols-6 overflow-hidden" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => {
          const x = i % 6
          const y = Math.floor(i / 6)
          return (
            <motion.div key={i} initial={{ rotate: -90, scale: 0 }} animate={{ rotate: 0, scale: 1 }} transition={{ duration: 0.45, delay: 0.1 + (x + y) * 0.06, ease: [0.3, 0.9, 0.3, 1] }}>
              <Motif turns={(x & 1) ^ (3 * (y & 1))} className="block w-full" />
            </motion.div>
          )
        })}
      </div>
      <div className="p-6 md:p-9">
        <h2 id="notice-title" className="!text-[2.2rem] md:!text-[2.8rem]">This is a portfolio project</h2>
        <p className="mt-4 text-lg">Alex Rivera isn't a real person. I made up the engineer, the companies and the numbers to show how I design and build a site like this.</p>
        <p className="mt-3 text-night/75">The contact form is safe to try. It doesn't send anything.</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <button type="button" autoFocus onClick={close} className="btn flex-1 bg-cobalt text-glaze hover:bg-night">Look around</button>
          <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer" className="btn flex-1 border-2 border-cobalt text-cobalt hover:bg-wash">See my portfolio</a>
        </div>
        <p className="mt-5 text-sm text-night/75">Designed and built by Youssef Abotaleb</p>
      </div>
    </dialog>
  )
}
