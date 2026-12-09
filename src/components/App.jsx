import React, { useEffect, useState } from 'react'
import { COPY } from '../data/portfolioData'
import { Navbar } from './portfolio/Navbar'
import { HeroSection } from './portfolio/HeroSection'
import { AboutSection } from './portfolio/AboutSection'
import { ExpertiseSection } from './portfolio/ExpertiseSection'
import { ExperienceSection } from './portfolio/ExperienceSection'
import { ProjectsSection } from './portfolio/ProjectsSection'
import { CredentialsSection } from './portfolio/CredentialsSection'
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
    <div className="portfolio-root">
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
        <HeroSection lang={lang} copy={copy} />
        <AboutSection copy={copy} />
        <ExpertiseSection copy={copy} />
        <ExperienceSection copy={copy} />
        <ProjectsSection copy={copy} />
        <CredentialsSection copy={copy} />
        <ContactSection lang={lang} copy={copy} />
      </main>

      <Footer copy={copy} />
    </div>
  )
}

export default App
