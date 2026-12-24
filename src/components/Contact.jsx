import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Motif, TileBorder } from '../art/Motif'

function Field({ label, as: Tag = 'input', ...props }) {
  return (
    <label className="block">
      <span className="mb-2 block font-semibold">{label}</span>
      <Tag {...props} required className="block w-full resize-y border-2 border-transparent bg-glaze px-4 py-3 text-lg text-night outline-none focus:border-lemon" />
    </label>
  )
}

/** The message is folded into four tiles that turn into a rosette. */
function Done({ name, onAgain }) {
  const ref = useRef(null)
  useEffect(() => { ref.current.focus({ preventScroll: true }) }, [])
  return (
    <div>
      <div className="grid w-44 grid-cols-2 md:w-60" aria-hidden="true">
        {[0, 1, 3, 2].map((turns, i) => (
          <motion.div key={turns} initial={{ rotate: -180, scale: 0 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 130, damping: 15, delay: i * 0.12 }}>
            <Motif turns={turns} className="block w-full" />
          </motion.div>
        ))}
      </div>
      <h3 ref={ref} tabIndex={-1} className="mt-8 text-3xl font-bold tracking-[-0.02em] outline-none md:text-4xl">Thanks, {name}</h3>
      <p className="mt-3 max-w-[40ch] text-lg">Alex isn't real, so your message stayed in this browser and wasn't sent to anyone.</p>
      <button type="button" onClick={onAgain} className="link mt-4 py-2.5">Write another</button>
    </div>
  )
}

export default function Contact() {
  const [name, setName] = useState(null)
  const submit = (e) => {
    e.preventDefault()
    setName(new FormData(e.currentTarget).get('name').trim() || 'you')
  }
  return (
    <section id="contact" className="on-cobalt mt-28 bg-cobalt text-glaze md:mt-44">
      <TileBorder />
      <div className="wrap grid gap-12 py-20 md:grid-cols-2 md:gap-20 md:py-32">
        <div>
          <h2>Tell me what's not working yet</h2>
          <p className="mt-6 max-w-[40ch] text-lg text-wash md:text-xl">A slow screen, a payment flow nobody trusts, an idea on a napkin. A few sentences is enough to start.</p>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          {name ? (
            <motion.div key="done" exit={{ opacity: 0 }}><Done name={name} onAgain={() => setName(null)} /></motion.div>
          ) : (
            <motion.form key="form" onSubmit={submit} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.25 }} className="space-y-5">
              <Field label="Your name" name="name" autoComplete="name" />
              <Field label="Email" name="email" type="email" autoComplete="email" />
              <Field label="What do you need?" name="message" as="textarea" rows={5} />
              <button type="submit" className="btn w-full bg-lemon text-night hover:bg-glaze sm:w-auto">Send message</button>
              <p className="text-sm text-wash">This is a demo form. Nothing you type leaves your browser.</p>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
