export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-bg" />
      <div className="container hero-content">
        <p className="hero-greeting">Hola, soy</p>
        <h1 className="hero-name">Bogar Antonio Reyes Yam</h1>
        <h2 className="hero-role">Estudiante de Ingeniería en Sistemas Computacionales</h2>
        <p className="hero-desc">
          Desarrollador frontend en formación, apasionado por crear interfaces web modernas,
          funcionales y con experiencia de usuario cuidada. Me enfoco en React y el ecosistema
          JavaScript para transformar ideas en código limpio. Me gustan los proyectos
          desafiantes donde puedo aprender y crecer como profesional. Siempre buscando
          nuevas oportunidades para aplicar y perfeccionar mis habilidades.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            Ver proyectos
          </a>
          <a href="#contact" className="btn btn-outline">
            Contactar
          </a>
        </div>
      </div>
      <style>{`
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
          overflow: hidden;
          padding-top: 80px;
        }
        .hero-bg {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 600px 400px at 20% 50%, rgba(108,99,255,0.08), transparent),
            radial-gradient(ellipse 500px 500px at 80% 30%, rgba(255,107,157,0.06), transparent);
          pointer-events: none;
        }
        .hero-content {
          position: relative;
          z-index: 1;
        }
        .hero-greeting {
          font-size: 1.05rem;
          color: var(--accent);
          font-weight: 500;
          margin-bottom: 8px;
        }
        .hero-name {
          font-size: clamp(3rem, 8vw, 5.5rem);
          font-weight: 800;
          line-height: 1.05;
          background: var(--gradient-1);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 12px;
        }
        .hero-role {
          font-size: 1.3rem;
          font-weight: 400;
          color: var(--text-secondary);
          margin-bottom: 20px;
        }
        .hero-desc {
          font-size: 1.05rem;
          color: var(--text-secondary);
          max-width: 540px;
          line-height: 1.7;
          margin-bottom: 36px;
        }
        .hero-actions {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }
        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 14px 32px;
          border-radius: var(--radius-sm);
          font-weight: 600;
          font-size: 0.95rem;
          transition: var(--transition);
          cursor: pointer;
          border: none;
        }
        .btn-primary {
          background: var(--gradient-1);
          color: #fff;
        }
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 30px var(--accent-glow);
        }
        .btn-outline {
          background: transparent;
          color: var(--text-primary);
          border: 1.5px solid var(--border);
        }
        .btn-outline:hover {
          border-color: var(--accent);
          color: var(--accent);
          transform: translateY(-2px);
        }
      `}</style>
    </section>
  )
}
