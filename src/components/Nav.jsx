import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Motif } from '../art/Motif'

const links = [['work', 'Work'], ['about', 'About'], ['tools', 'Tools'], ['experience', 'Experience'], ['contact', 'Contact']]

export default function Nav() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ;['top', ...links.map(([id]) => id)].forEach((id) => seen.observe(document.getElementById(id)))
    return () => seen.disconnect()
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-grout bg-glaze">
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between gap-3">
        <a href="#top" aria-label="Alex Rivera, back to top" className="group flex items-center gap-3 text-lg font-bold tracking-[-0.02em]">
          <span className="block size-9 overflow-hidden transition-transform duration-500 group-hover:rotate-90"><Motif className="block" /></span>
          <span className="hidden sm:block">Alex Rivera</span>
        </a>
        <ul className="flex text-[0.9rem] font-semibold sm:gap-2 sm:text-base">
          {links.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? 'location' : undefined} className="relative flex h-16 items-center px-[clamp(0.3rem,1.6vw,0.8rem)]">
                {label}
                {active === id && <motion.span layoutId="here" className="absolute inset-x-1 bottom-0 h-1.5 bg-lemon" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
