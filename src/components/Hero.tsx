import { useEffect, useState } from 'react'
import { SprayCan } from './SprayCan'
import './Hero.css'

export function Hero() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(true)
  }, [])

  return (
    <section className="hero">
      <div className="hero__grid-bg" />
      <div className="hero__gradient" />
      <div className="hero__noise" />

      <div className="hero__inner">
        <div className="hero__content">
          <div className={`hero__badge ${visible ? 'hero__badge--visible' : ''}`}>
            <span className="hero__badge-dot" />
            <span className="hero__badge-text">Engineered Excellence</span>
          </div>

          <h1 className={`hero__title ${visible ? 'hero__title--visible' : ''}`}>
            Precision que<br />
            <span className="hero__title-accent">mueve tu motor</span>
          </h1>

          <p className={`hero__subtitle ${visible ? 'hero__subtitle--visible' : ''}`}>
            Componentes automotrices de alto rendimiento diseñados bajo estándares industriales rigurosos. Calidad profesional en cada pieza.
          </p>

          <div className={`hero__actions ${visible ? 'hero__actions--visible' : ''}`}>
            <a href="#productos" className="hero__btn-primary">
              Explorar Catálogo
              <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 9h10M10 5l4 4-4 4" />
              </svg>
            </a>
            <a href="#categorias" className="hero__btn-secondary">
              Specs Técnicos
            </a>
          </div>

          <div className={`hero__stats ${visible ? 'hero__stats--visible' : ''}`}>
            <div className="hero__stat">
              <span className="hero__stat-value">500+</span>
              <span className="hero__stat-label">Productos</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-value">15K+</span>
              <span className="hero__stat-label">Clientes</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-value">12</span>
              <span className="hero__stat-label">Meses Garantía</span>
            </div>
          </div>
        </div>

        <div className={`hero__visual ${visible ? 'hero__visual--visible' : ''}`}>
          <SprayCan />
        </div>
      </div>

      <div className="hero__scroll-indicator">
        <span>Scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  )
}
