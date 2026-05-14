import './Trust.css'

const trustItems = [
  {
    title: 'Envío Rápido',
    desc: 'Despacho en 24h. Cobertura nacional con tracking en tiempo real.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M1 3h15v13H1z" />
        <path d="M16 8h4l3 3v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
  {
    title: 'Garantía de Fábrica',
    desc: '12 meses de garantía directa. Respaldo total en cada pieza.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Atención Especializada',
    desc: 'Equipo técnico disponible. Asesoría personalizada para tu vehículo.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
      </svg>
    ),
  },
  {
    title: 'Productos Certificados',
    desc: 'Certificación ISO 9001. Cumplimiento de estándares internacionales.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
]

export function Trust() {
  return (
    <section className="trust" id="garantia">
      <div className="trust__inner">
        <div className="trust__header">
          <p className="trust__label">Compromiso AEC</p>
          <h2 className="trust__title">
            Garantía y<br />
            <span className="trust__title-accent">Confianza</span>
          </h2>
          <div className="trust__line" />
          <p className="trust__desc">
            Nuestros componentes pasan por pruebas rigurosas de estrés para cumplir y superar las especificaciones OEM.
          </p>
        </div>

        <div className="trust__grid">
          {trustItems.map((item, i) => (
            <div key={item.title} className="trust__item">
              <div className="trust__item-icon">{item.icon}</div>
              <h3 className="trust__item-title">{item.title}</h3>
              <p className="trust__item-desc">{item.desc}</p>
              {i < trustItems.length - 1 && <div className="trust__item-divider" />}
            </div>
          ))}
        </div>

        <div className="trust__cta">
          <a href="#contacto" className="trust__btn">
            Solicitar Cotización
            <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 9h10M10 5l4 4-4 4" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
