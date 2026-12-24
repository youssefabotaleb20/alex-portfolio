import { MotionConfig } from 'framer-motion'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Work from './components/Work'
import About from './components/About'
import Tools from './components/Tools'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import PortfolioNotice from './components/PortfolioNotice'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Hero />
        <Work />
        <About />
        <Tools />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <PortfolioNotice />
    </MotionConfig>
  )
}
