import React, { useState } from 'react'
import { PROFILE } from '../../data/portfolioData'

export function Navbar({ lang, onToggleLang, theme, onToggleTheme, copy }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { href: '#about', label: copy.nav.about },
    { href: '#expertise', label: copy.nav.expertise },
    { href: '#experience', label: copy.nav.experience },
    { href: '#projects', label: copy.nav.projects },
    { href: '#credentials', label: copy.nav.credentials },
  ]

  const handleLinkClick = () => {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="container-shell header-inner">
        <a href="#top" className="brand-link" aria-label={PROFILE.displayName}>
          <img
            src="/images/svg/logo.svg"
            alt=""
            className="brand-mark"
            width="34"
            height="34"
          />
          <span>{PROFILE.displayName}</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary">
          {links.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn mono"
            onClick={onToggleLang}
            aria-label={lang === 'fr' ? 'Switch to English' : 'Passer en français'}
            title={lang === 'fr' ? 'Switch to English' : 'Passer en français'}
          >
            {lang === 'fr' ? 'EN' : 'FR'}
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Passer en mode sombre'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            <i className={theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon'} aria-hidden="true" />
          </button>

          <a href="#contact" className="nav-cta">
            <span>{copy.nav.contact}</span>
            <i className="fa-solid fa-arrow-right" aria-hidden="true" />
          </a>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
          >
            <i className={menuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'} aria-hidden="true" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation" className="mobile-drawer" aria-label="Mobile">
          {links.map((item) => (
            <a key={item.href} href={item.href} onClick={handleLinkClick}>
              {item.label}
            </a>
          ))}
          <a href="#contact" onClick={handleLinkClick} style={{ color: 'var(--accent)', fontWeight: 600 }}>
            {copy.nav.contact}
          </a>
        </nav>
      )}
    </header>
  )
}
