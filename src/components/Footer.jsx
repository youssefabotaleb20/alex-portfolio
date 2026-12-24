import { GITHUB_URL, LINKEDIN_URL, PORTFOLIO_URL } from '../lib/palette'

const out = { target: '_blank', rel: 'noopener noreferrer', className: 'link inline-block py-2.5' }

export default function Footer() {
  return (
    <footer className="on-cobalt bg-night text-glaze">
      <div className="wrap grid gap-8 py-12 md:grid-cols-[1fr_auto] md:items-end md:py-16">
        <div>
          <p className="max-w-[46ch] text-lg">This is a portfolio project. Alex Rivera, the companies and the numbers are invented. The site was designed and built by Youssef Abotaleb.</p>
          <ul className="mt-3 flex flex-wrap gap-x-7">
            <li><a href={PORTFOLIO_URL} {...out}>Youssef's portfolio</a></li>
            <li><a href={GITHUB_URL} {...out}>GitHub</a></li>
            <li><a href={LINKEDIN_URL} {...out}>LinkedIn</a></li>
          </ul>
        </div>
        <a href="#top" className="link justify-self-start py-2.5">Back to top</a>
      </div>
    </footer>
  )
}
