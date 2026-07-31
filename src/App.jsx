import { useEffect, useState } from 'react'
import GradientBackground from './components/UI/GradientBackground'
import CursorGlow from './components/UI/CursorGlow'
import ScrollProgressBar from './components/UI/ScrollProgressBar'
import BackToTop from './components/UI/BackToTop'
import Loader from './components/UI/Loader'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Skills from './components/Skills/Skills'
import Projects from './components/Projects/Projects'
import Experience from './components/Experience/Experience'
import Achievements from './components/Achievements/Achievements'
import Services from './components/Services/Services'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1400)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  return (
    <>
      <Loader visible={loading} />
      <GradientBackground />
      <CursorGlow />
      <ScrollProgressBar />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Services />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </>
  )
}
