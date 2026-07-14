export default function SPAProject() {
  return (
    <section
      id="spa"
      className="section"
      style={{ background: 'var(--bg-secondary)' }}
    >
      <div className="container">
        <span className="section-label">Proyecto Estrella</span>
        <h2 className="section-title">SPA: Aplicación de una Sola Página</h2>
        <p className="section-subtitle">
          Este es mi proyecto SPA final, donde integro todo lo aprendido: enrutamiento
          del lado del cliente, consumo de APIs, estado global y diseño responsivo.
        </p>

        <div className="spa-card">
          <div className="spa-preview">
            <div className="spa-illu">
              <div className="illu-dot" style={{ top: '10%', left: '20%', width: 12, height: 12, background: '#6c63ff', animationDelay: '0s' }} />
              <div className="illu-dot" style={{ top: '30%', right: '15%', width: 8, height: 8, background: '#ff6b9d', animationDelay: '0.3s' }} />
              <div className="illu-dot" style={{ bottom: '20%', left: '30%', width: 10, height: 10, background: '#00d4ff', animationDelay: '0.6s' }} />
              <div className="illu-dot" style={{ bottom: '35%', right: '25%', width: 6, height: 6, background: '#f59e0b', animationDelay: '0.9s' }} />
              <div className="illu-ring" />
              <div className="illu-ring" style={{ width: 180, height: 180, animationDelay: '1s' }} />
              <div className="illu-ring" style={{ width: 260, height: 260, animationDelay: '2s' }} />
            </div>
          </div>
          <div className="spa-info">
            <h3 className="spa-name">CriticPixel</h3>
            <div className="spa-meta">
              <div className="spa-meta-item">
                <span className="spa-meta-label">Problema que resuelve</span>
                <p className="spa-meta-text">
                  No existía una plataforma sencilla donde los usuarios pudieran compartir
                  críticas y reseñas de contenido digital de forma rápida, visual e interactiva.
                </p>
              </div>
              <div className="spa-meta-item">
                <span className="spa-meta-label">Público objetivo</span>
                <p className="spa-meta-text">
                  Usuarios de internet interesados en leer y escribir reseñas sobre películas,
                  series, juegos y contenido digital.
                </p>
              </div>
            </div>
            <p className="spa-desc">
              Mi proyecto SPA final: una plataforma de crítica y reseñas desplegada
              en Vercel. Integra todo lo aprendido durante la carrera.
            </p>
            <ul className="spa-features">
              <li>Arquitectura SPA con enrutamiento del lado del cliente</li>
              <li>Consumo de APIs REST externas</li>
              <li>Diseño responsivo con estilos modernos</li>
              <li>Componentes reutilizables y modulares</li>
              <li>Despliegue continuo en Vercel</li>
              <li>Interfaz intuitiva y experiencia de usuario pulida</li>
            </ul>
            <div className="spa-status">
              <span className="spa-meta-label">Estado actual</span>
              <span className="spa-status-badge">Desplegado y funcional</span>
            </div>
            <div className="spa-tech">
              <span>JavaScript</span>
              <span>HTML</span>
              <span>CSS</span>
              <span>Vercel</span>
            </div>
            <a
              href="https://criticpixel.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="spa-link"
            >
              Ver proyecto en vivo
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17l9.2-9.2M17 17V7.8H7.8"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
      <style>{`
        .spa-card {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 48px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 40px;
          margin-top: 40px;
          align-items: center;
        }
        .spa-preview {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .spa-illu {
          position: relative;
          width: 260px;
          height: 260px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .illu-dot {
          position: absolute;
          border-radius: 50%;
          animation: float 4s ease-in-out infinite;
        }
        .illu-ring {
          position: absolute;
          width: 130px;
          height: 130px;
          border: 2px solid rgba(108, 99, 255, 0.15);
          border-radius: 50%;
          animation: pulse-ring 4s ease-in-out infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-16px); }
        }
        @keyframes pulse-ring {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.15); opacity: 1; }
        }
        .spa-name {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 12px;
        }
        .spa-desc {
          color: var(--text-secondary);
          margin-bottom: 20px;
          font-size: 0.95rem;
          line-height: 1.7;
        }
        .spa-meta {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 20px;
        }
        .spa-meta-item {
          background: rgba(108, 99, 255, 0.05);
          border: 1px solid rgba(108, 99, 255, 0.1);
          border-radius: var(--radius-sm);
          padding: 16px;
        }
        .spa-meta-label {
          display: block;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--accent);
          margin-bottom: 6px;
        }
        .spa-meta-text {
          font-size: 0.88rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }
        .spa-status {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
        }
        .spa-status-badge {
          display: inline-block;
          font-size: 0.78rem;
          font-weight: 600;
          padding: 5px 14px;
          border-radius: 20px;
          background: rgba(16, 185, 129, 0.15);
          color: #10b981;
        }
        .spa-features {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 24px;
        }
        .spa-features li {
          color: var(--text-secondary);
          font-size: 0.92rem;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .spa-features li::before {
          content: '▹';
          color: var(--accent);
        }
        .spa-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .spa-tech span {
          font-size: 0.78rem;
          font-weight: 500;
          padding: 6px 14px;
          border-radius: 20px;
          background: rgba(108, 99, 255, 0.1);
          color: var(--accent-light);
        }
        .spa-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 20px;
          padding: 12px 24px;
          background: var(--gradient-1);
          color: #fff;
          border-radius: var(--radius-sm);
          font-weight: 600;
          font-size: 0.9rem;
          transition: var(--transition);
        }
        .spa-link:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 30px var(--accent-glow);
        }
        @media (max-width: 768px) {
          .spa-card {
            grid-template-columns: 1fr;
            padding: 28px;
            gap: 32px;
          }
          .spa-preview {
            order: -1;
          }
        }
      `}</style>
    </section>
  )
}
