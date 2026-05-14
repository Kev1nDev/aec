import { useState, useEffect } from 'react'
import './Header.css'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="header__inner">
        <a href="#" className="header__logo">
          <svg className="header__logo-icon" viewBox="0 0 32 32" fill="currentColor">
            <circle cx="16" cy="16" r="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M16 2 L18 8 L14 8 Z" />
            <path d="M16 30 L18 24 L14 24 Z" />
            <path d="M2 16 L8 14 L8 18 Z" />
            <path d="M30 16 L24 14 L24 18 Z" />
            <path d="M6.5 6.5 L10 9 L8.5 10.5 Z" />
            <path d="M25.5 25.5 L22 23 L23.5 21.5 Z" />
            <path d="M25.5 6.5 L23.5 10.5 L22 9 Z" />
            <path d="M6.5 25.5 L9 21.5 L10.5 23 Z" />
          </svg>
          <span className="header__logo-text">AEC</span>
        </a>

        <nav className="header__nav">
          <a href="#categorias" className="header__nav-link">Productos</a>
          <a href="#productos" className="header__nav-link">Catálogo</a>
          <a href="#aliados" className="header__nav-link">Aliados</a>
          <a href="#garantia" className="header__nav-link">Calidad</a>
        </nav>

        <a href="#contacto" className="header__cta">
          Contactar
        </a>

        <button
          className="header__mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className={`header__hamburger ${mobileOpen ? 'header__hamburger--open' : ''}`}>
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>

      <div className={`header__mobile-nav ${mobileOpen ? 'header__mobile-nav--open' : ''}`}>
        <a href="#categorias" onClick={() => setMobileOpen(false)}>Productos</a>
        <a href="#productos" onClick={() => setMobileOpen(false)}>Catálogo</a>
        <a href="#aliados" onClick={() => setMobileOpen(false)}>Aliados</a>
        <a href="#garantia" onClick={() => setMobileOpen(false)}>Calidad</a>
        <a href="#contacto" onClick={() => setMobileOpen(false)}>Contactar</a>
      </div>
    </header>
  )
}
