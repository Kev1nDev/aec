import { useEffect, useRef, useState } from 'react'
import './Allies.css'

const allies = [
  { name: 'AutoZone', initials: 'AZ' },
  { name: 'NAPA', initials: 'NAPA' },
  { name: 'O\'Reilly', initials: "O'R" },
  { name: 'Advance Auto', initials: 'AA' },
  { name: 'Bosch', initials: 'BS' },
  { name: 'Denso', initials: 'DN' },
  { name: 'Mann Filter', initials: 'MF' },
  { name: 'Mahle', initials: 'MH' },
  { name: 'Continental', initials: 'CT' },
  { name: 'Valeo', initials: 'VL' },
]

export function Allies() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return

    let animationId: number
    let scrollPos = 0
    const speed = 0.5

    const animate = () => {
      if (!isHovered) {
        scrollPos += speed
        if (scrollPos >= el.scrollWidth / 2) {
          scrollPos = 0
        }
        el.scrollLeft = scrollPos
      }
      animationId = requestAnimationFrame(animate)
    }

    animationId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationId)
  }, [isHovered])

  const doubledAllies = [...allies, ...allies]

  return (
    <section className="allies" id="aliados">
      <div className="allies__inner">
        <div className="allies__header">
          <p className="allies__label">Red de Confianza</p>
          <h2 className="allies__title">Aliados Estratégicos</h2>
          <div className="allies__line" />
          <p className="allies__desc">
            Distribuidores y fabricantes que respaldan nuestra cadena de suministro global.
          </p>
        </div>

        <div
          className="allies__carousel"
          ref={scrollRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="allies__track">
            {doubledAllies.map((ally, i) => (
              <div key={`${ally.name}-${i}`} className="ally-card">
                <div className="ally-card__logo">
                  <span>{ally.initials}</span>
                </div>
                <span className="ally-card__name">{ally.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="allies__stats">
          <div className="allies__stat">
            <span className="allies__stat-value">50+</span>
            <span className="allies__stat-label">Aliados Globales</span>
          </div>
          <div className="allies__stat-divider" />
          <div className="allies__stat">
            <span className="allies__stat-value">12</span>
            <span className="allies__stat-label">Países</span>
          </div>
          <div className="allies__stat-divider" />
          <div className="allies__stat">
            <span className="allies__stat-value">99.2%</span>
            <span className="allies__stat-label">Entregas a Tiempo</span>
          </div>
        </div>
      </div>
    </section>
  )
}
