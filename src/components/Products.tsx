import './Products.css'

const products = [
  {
    sku: 'AEC-BF-4012',
    name: 'Bomba Eléctrica Universal',
    desc: 'Sistema de combustible de alto rendimiento para inyección multipunto.',
    price: '$45.00',
    badge: 'HIGH-FLOW',
    specs: ['3-4.5 bar', '120 L/h', '12V DC'],
  },
  {
    sku: 'AEC-SP-7701',
    name: 'Spray Cerámico Negro',
    desc: 'Recubrimiento resistente a 800°C con acabado mate satinado.',
    price: '$12.50',
    badge: 'THERMAL',
    specs: ['800°C max', '400ml', 'Mate'],
  },
  {
    sku: 'AEC-FF-3305',
    name: 'Filtro Inline Alta Presión',
    desc: 'Filtración de 10μm en acero inoxidable con conexión push-lock.',
    price: '$8.90',
    badge: 'MICRO',
    specs: ['10μm', '8mm', 'Inox'],
  },
  {
    sku: 'AEC-SI-2200',
    name: 'Silicona RTV Roja',
    desc: 'Sellador de alta temperatura, resistencia de -60°C a 300°C.',
    price: '$6.75',
    badge: 'RTV',
    specs: ['300°C', '24h cura', 'Rojo'],
  },
  {
    sku: 'AEC-BF-5020',
    name: 'Bomba Mecánica Classic',
    desc: 'Bomba de diafragma para motores de carburador con flujo constante.',
    price: '$32.00',
    badge: 'CLASSIC',
    specs: ['0.8 bar', '90 L/h', 'Mecánica'],
  },
]

export function Products() {
  return (
    <section className="products" id="productos">
      <div className="products__grid-bg" />

      <div className="products__inner">
        <div className="products__header">
          <p className="products__label">Selección Técnica</p>
          <h2 className="products__title">Componentes Destacados</h2>
          <div className="products__line" />
        </div>

        <div className="products__scroll">
          {products.map((p) => (
            <div key={p.sku} className="product-card">
              <div className="product-card__header">
                <span className="product-card__badge">{p.badge}</span>
                <span className="product-card__sku">{p.sku}</span>
              </div>

              <div className="product-card__visual">
                <div className="product-card__glow" />
                <svg className="product-card__graphic" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="0.5">
                  <circle cx="100" cy="100" r="70" stroke="var(--outline-variant)" strokeWidth="0.5" strokeDasharray="3 3" />
                  <circle cx="100" cy="100" r="45" stroke="var(--secondary)" strokeWidth="0.5" opacity="0.3" />
                  <circle cx="100" cy="100" r="20" stroke="var(--primary)" strokeWidth="0.5" opacity="0.2" />
                  <circle cx="100" cy="100" r="4" fill="var(--secondary)" opacity="0.6" />
                  <line x1="100" y1="20" x2="100" y2="180" stroke="var(--outline-variant)" strokeWidth="0.3" opacity="0.3" />
                  <line x1="20" y1="100" x2="180" y2="100" stroke="var(--outline-variant)" strokeWidth="0.3" opacity="0.3" />
                  <path d="M100 30 L115 85 L100 100 L85 85 Z" fill="var(--secondary)" opacity="0.08" stroke="var(--secondary)" strokeWidth="0.5" />
                  <path d="M100 170 L115 115 L100 100 L85 115 Z" fill="var(--primary)" opacity="0.08" stroke="var(--primary)" strokeWidth="0.5" />
                </svg>
              </div>

              <h3 className="product-card__name">{p.name}</h3>
              <p className="product-card__desc">{p.desc}</p>

              <div className="product-card__specs">
                {p.specs.map((spec) => (
                  <span key={spec} className="product-card__spec">{spec}</span>
                ))}
              </div>

              <div className="product-card__footer">
                <span className="product-card__price">{p.price}</span>
                <button className="product-card__btn" aria-label="Agregar al carrito">
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="10" cy="10" r="8" />
                    <line x1="10" y1="6" x2="10" y2="14" />
                    <line x1="6" y1="10" x2="14" y2="10" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
