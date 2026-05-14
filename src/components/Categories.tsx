import './Categories.css'

const categories = [
  {
    name: 'Bombas de Gasolina',
    desc: 'Sistemas de entrega de combustible de alto flujo para combustión óptima.',
    count: '120+ modelos',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="24" cy="24" r="16" />
        <circle cx="24" cy="24" r="6" />
        <line x1="24" y1="4" x2="24" y2="10" />
        <line x1="24" y1="38" x2="24" y2="44" />
        <line x1="4" y1="24" x2="10" y2="24" />
        <line x1="38" y1="24" x2="44" y2="24" />
      </svg>
    ),
  },
  {
    name: 'Pinturas Aerosol',
    desc: 'Recubrimientos de grado industrial con alta resistencia térmica y química.',
    count: '85+ colores',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="16" y="10" width="16" height="28" rx="2" />
        <rect x="12" y="38" width="24" height="4" rx="1" />
        <line x1="24" y1="4" x2="24" y2="10" />
        <circle cx="24" cy="22" r="4" />
        <line x1="20" y1="22" x2="16" y2="18" />
      </svg>
    ),
  },
  {
    name: 'Filtros de Gasolina',
    desc: 'Elementos de micro-filtración para proteger componentes internos del motor.',
    count: '95+ referencias',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polygon points="24,4 42,14 42,34 24,44 6,34 6,14" />
        <polygon points="24,14 34,20 34,28 24,34 14,28 14,20" />
      </svg>
    ),
  },
  {
    name: 'Silicon Automotriz',
    desc: 'Selladores RTV de alta temperatura para juntas sin compromiso de sellado.',
    count: '40+ formulaciones',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M24 4 C24 4 36 16 36 28 C36 34.6 30.6 40 24 40 C17.4 40 12 34.6 12 28 C12 16 24 4 24 4Z" />
        <ellipse cx="24" cy="28" rx="5" ry="3" />
      </svg>
    ),
  },
]

export function Categories() {
  return (
    <section className="categories" id="categorias">
      <div className="categories__inner">
        <div className="categories__header">
          <div>
            <p className="categories__label">Línea de Productos</p>
            <h2 className="categories__title">Categorías Técnicas</h2>
            <div className="categories__line" />
          </div>
          <a href="#" className="categories__link">
            Ver Todas las Categorías
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 4l4 4-4 4" />
            </svg>
          </a>
        </div>

        <div className="categories__grid">
          {categories.map((cat, i) => (
            <div key={cat.name} className="category-card" style={{ '--delay': `${i * 0.1}s` } as React.CSSProperties}>
              <div className="category-card__accent" />
              <div className="category-card__icon-wrap">
                <div className="category-card__icon">{cat.icon}</div>
              </div>
              <h3 className="category-card__name">{cat.name}</h3>
              <p className="category-card__desc">{cat.desc}</p>
              <div className="category-card__footer">
                <span className="category-card__count">{cat.count}</span>
                <a href="#" className="category-card__link">
                  Ver Specs
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 8h8M9 5l3 3-3 3" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
