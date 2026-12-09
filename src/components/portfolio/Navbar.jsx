import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PROFILE } from '../../data/portfolioData'

const SECTION_IDS = ['top', 'projects', 'expertise', 'journey', 'contact']

export function Navbar({ lang, onToggleLang, theme, onToggleTheme, copy }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('top')

  const links = [
    { id: 'projects', href: '#projects', label: copy.nav.projects },
    { id: 'expertise', href: '#expertise', label: copy.nav.expertise },
    { id: 'journey', href: '#journey', label: lang === 'fr' ? 'Parcours' : 'Journey' },
    { id: 'contact', href: '#contact', label: lang === 'fr' ? 'Contact' : 'Contact' },
  ]

  useEffect(() => {
    const observers = []
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id)
            }
          })
        },
        { rootMargin: '-35% 0px -50% 0px' }
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  return (
    <header className="floating-topbar">
      <div className="container-wide topbar-shell">
        <a href="#top" className="brand-pill" aria-label={PROFILE.displayName}>
          <img src="/images/svg/logo.svg" alt="" width="30" height="30" />
          <span className="display-font">{PROFILE.displayName}</span>
        </a>

        <nav className="nav-dock" aria-label="Primary">
          {links.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={item.href}
                className={`dock-item ${isActive ? 'active' : ''}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="dock-active-pill"
                    className="dock-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span>{item.label}</span>
              </a>
            )
          })}
        </nav>

        <div className="controls-pill">
          <button
            type="button"
            className="pill-btn mono"
            onClick={onToggleLang}
            aria-label={lang === 'fr' ? 'Switch to English' : 'Passer en français'}
          >
            {lang === 'fr' ? 'EN' : 'FR'}
          </button>

          <button
            type="button"
            className="pill-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Passer au thème sombre'}
          >
            <i className={theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon'} aria-hidden="true" />
          </button>

          <a href="#contact" className="pill-cta">
            <span>{copy.nav.contact}</span>
            <i className="fa-solid fa-arrow-up-right-from-square" style={{ fontSize: '0.7rem' }} aria-hidden="true" />
          </a>

          <button
            type="button"
            className="pill-btn mobile-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
          >
            <i className={menuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'} aria-hidden="true" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-sheet"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.2 }}
          >
            {links.map((item) => (
              <a key={item.id} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
