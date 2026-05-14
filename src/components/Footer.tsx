import './Footer.css'

export function Footer() {
  return (
    <footer className="footer" id="contacto">
      <div className="footer__accent-line" />
      <div className="footer__bg-text">AEC AUTOMOTIVE</div>

      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <svg className="footer__brand-icon" viewBox="0 0 32 32" fill="currentColor">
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
            <div>
              <span className="footer__brand-name">AEC AUTOMOTIVE</span>
              <span className="footer__brand-tagline">Engineered Excellence</span>
            </div>
          </div>

          <nav className="footer__nav">
            <div className="footer__col">
              <h4 className="footer__col-title">Productos</h4>
              <ul>
                <li><a href="#">Bombas de Gasolina</a></li>
                <li><a href="#">Pinturas Aerosol</a></li>
                <li><a href="#">Filtros</a></li>
                <li><a href="#">Silicon Automotriz</a></li>
              </ul>
            </div>
            <div className="footer__col">
              <h4 className="footer__col-title">Recursos</h4>
              <ul>
                <li><a href="#">Catálogo Técnico</a></li>
                <li><a href="#">Fichas de Spec</a></li>
                <li><a href="#">Guías de Instalación</a></li>
                <li><a href="#">Compatibilidad</a></li>
              </ul>
            </div>
            <div className="footer__col">
              <h4 className="footer__col-title">Empresa</h4>
              <ul>
                <li><a href="#">Nosotros</a></li>
                <li><a href="#">Distribuidores</a></li>
                <li><a href="#">Certificaciones</a></li>
                <li><a href="#">Contacto</a></li>
              </ul>
            </div>
            <div className="footer__col">
              <h4 className="footer__col-title">Legal</h4>
              <ul>
                <li><a href="#">Privacidad</a></li>
                <li><a href="#">Términos</a></li>
                <li><a href="#">Garantías</a></li>
                <li><a href="#">Cookies</a></li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="footer__bottom">
          <div className="footer__social">
            <a href="#" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
              </svg>
            </a>
            <a href="#" aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>
            <a href="#" aria-label="YouTube">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="4" width="20" height="16" rx="4" />
                <polygon points="10,8 16,12 10,16" fill="currentColor" />
              </svg>
            </a>
            <a href="#" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>

          <p className="footer__copy">
            © 2026 AEC Automotive. Engineered Excellence.
          </p>
        </div>
      </div>
    </footer>
  )
}
