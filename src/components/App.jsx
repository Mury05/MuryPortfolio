import React, { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { COPY } from '../data/portfolioData'
import { Preloader } from './portfolio/Preloader'
import { Navbar } from './portfolio/Navbar'
import { HeroSection } from './portfolio/HeroSection'
import { ProjectsSection } from './portfolio/ProjectsSection'
import { ExpertiseSection } from './portfolio/ExpertiseSection'
import { JourneySection } from './portfolio/JourneySection'
import { ContactSection } from './portfolio/ContactSection'
import { Footer } from './portfolio/Footer'

function App() {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('portfolio_lang')
    return saved === 'en' || saved === 'fr' ? saved : 'fr'
  })

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('portfolio_theme')
    return saved === 'light' || saved === 'dark' ? saved : 'dark'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('portfolio_theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang)
    localStorage.setItem('portfolio_lang', lang)
  }, [lang])

  const copy = COPY[lang]

  const toggleLang = () => setLang((prev) => (prev === 'fr' ? 'en' : 'fr'))
  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))

  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio-experience">
        <Preloader lang={lang} />
        <div className="film-grain" aria-hidden="true" />

        <a href="#main-content" className="skip-link">
          {copy.nav.skipToContent}
        </a>

        <Navbar
          lang={lang}
          onToggleLang={toggleLang}
          theme={theme}
          onToggleTheme={toggleTheme}
          copy={copy}
        />

        <main id="main-content">
          <HeroSection lang={lang} theme={theme} copy={copy} />
          <ProjectsSection lang={lang} copy={copy} />
          <ExpertiseSection lang={lang} copy={copy} />
          <JourneySection lang={lang} />
          <ContactSection lang={lang} copy={copy} />
        </main>

        <Footer copy={copy} />
      </div>
    </MotionConfig>
  )
}

export default App
