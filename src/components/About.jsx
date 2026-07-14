export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <span className="section-label">Sobre mí</span>
        <h2 className="section-title">Conóceme un poco</h2>
        <div className="about-grid">
          <div className="about-text">
            <p>
              Soy estudiante de Ingeniería en Sistemas Computacionales apasionado por el
              desarrollo web. Me encanta construir interfaces modernas, limpias y funcionales
              usando React y el ecosistema frontend.
            </p>
            <p>
              A lo largo de mi formación he trabajado en diversos proyectos escolares y clones
              de aplicaciones populares que me han permitido aplicar y reforzar conceptos clave
              como componentes, estado, rutas, consumo de APIs y diseño responsivo.
            </p>
            <p>
              Mi objetivo es seguir creciendo como desarrollador, contribuir a proyectos
              desafiantes y eventualmente especializarme en arquitectura frontend y
              experiencia de usuario.
            </p>
          </div>
          <div className="about-learning">
            <h3 className="about-subtitle">Áreas que quiero seguir aprendiendo</h3>
            <div className="learning-tags">
              <span>React Native</span>
              <span>TypeScript</span>
              <span>Node.js</span>
              <span>Bases de datos</span>
              <span>Docker</span>
              <span>Testing</span>
              <span>Cloud Computing</span>
              <span>UX/UI Design</span>
            </div>
          </div>
          <div className="about-stats">
            <div className="stat-card">
              <span className="stat-number">3+</span>
              <span className="stat-label">Años estudiando</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">15+</span>
              <span className="stat-label">Proyectos realizados</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">5+</span>
              <span className="stat-label">Tecnologías</span>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          margin-top: 40px;
          align-items: start;
        }
        .about-text p {
          color: var(--text-secondary);
          margin-bottom: 18px;
          font-size: 1rem;
          line-height: 1.8;
        }
        .about-stats {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }
        .about-learning {
          margin-top: 32px;
        }
        .about-subtitle {
          font-size: 1.1rem;
          font-weight: 600;
          margin-bottom: 16px;
          color: var(--text-primary);
        }
        .learning-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .learning-tags span {
          font-size: 0.82rem;
          font-weight: 500;
          padding: 8px 16px;
          border-radius: 20px;
          background: rgba(255, 107, 157, 0.1);
          color: #ff6b9d;
          border: 1px solid rgba(255, 107, 157, 0.15);
        }
        .stat-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 28px 20px;
          text-align: center;
          display: flex;
          flex-direction: column;
          gap: 6px;
          transition: var(--transition);
        }
        .stat-card:hover {
          border-color: var(--accent);
          transform: translateY(-4px);
        }
        .stat-number {
          font-size: 2rem;
          font-weight: 800;
          background: var(--gradient-1);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .stat-label {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .about-stats {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        @media (max-width: 500px) {
          .about-stats {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  )
}
