import { useId, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FIRST_YEAR, jobs, THIS_YEAR } from '../data/alex'

const years = Array.from({ length: THIS_YEAR - FIRST_YEAR + 1 }, (_, i) => FIRST_YEAR + i)

/** One tile per year since 2018; the years spent in this job are filled. */
function Years({ job }) {
  return (
    <div className="grid grid-cols-9 gap-px" aria-hidden="true">
      {years.map((y, i) => {
        const on = y >= job.from && y <= job.to
        return (
          <span key={y} className="relative block aspect-square overflow-hidden bg-wash">
            {on && (
              <motion.span
                className={`absolute inset-0 origin-left ${job.now ? 'bg-lemon' : 'bg-cobalt'}`}
                initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: '0px 0px -15% 0px' }}
                transition={{ duration: 0.35, delay: 0.1 + (i - (job.from - FIRST_YEAR)) * 0.14, ease: [0.3, 0.9, 0.3, 1] }}
              />
            )}
          </span>
        )
      })}
    </div>
  )
}

function Job({ job }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <li className="grid gap-5 border-t-2 border-night py-8 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-16 md:py-10">
      <div>
        <Years job={job} />
        <p className="mt-2.5 font-semibold tabular-nums">{job.from} to {job.now ? 'now' : job.to}</p>
      </div>
      <div>
        <h3 className="text-3xl font-bold leading-tight tracking-[-0.02em] md:text-4xl">{job.role}, {job.company}</h3>
        <p className="mt-3 max-w-[58ch] text-lg">{job.text}</p>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="link mt-2 py-2.5">
          {open ? 'Hide highlights' : 'Show highlights'}
        </button>
        <div id={id}>
          <AnimatePresence initial={false}>
            {open && (
              <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.3, 0.9, 0.3, 1] }} className="overflow-hidden">
                {job.points.map((p) => (
                  <li key={p} className="mt-2 flex items-baseline gap-3"><span className="size-2.5 shrink-0 bg-lemon outline-1 outline-night" />{p}</li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </div>
    </li>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="wrap pt-28 md:pt-44">
      <h2>Eight years, four teams</h2>
      <ol className="mt-12 border-b-2 border-night md:mt-16">{jobs.map((j) => <Job key={j.company} job={j} />)}</ol>
    </section>
  )
}
