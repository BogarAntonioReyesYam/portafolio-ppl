const projects = [
  {
    title: 'CriticPixel',
    desc: 'Plataforma de crítica y reseñas desplegada en Vercel. Aplicación web completa con interfaz moderna y funcional.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    gradient: 'linear-gradient(135deg, #6c63ff, #8b83ff)',
    icon: 'CP',
    repo: 'https://github.com/BogarAntonioReyesYam/criticpixel',
  },
  {
    title: 'Sistema PRISMA',
    desc: 'Sistema de gestión desarrollado en JavaScript. Proyecto de ingeniería con enfoque en administración de datos.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    gradient: 'linear-gradient(135deg, #10b981, #059669)',
    icon: 'PR',
    repo: 'https://github.com/BogarAntonioReyesYam/Sistema-PRISMA',
  },
  {
    title: 'Desarrollo Ágil',
    desc: 'Trabajo escolar sobre metodologías de desarrollo ágil, desplegado con GitHub Pages.',
    tags: ['HTML', 'CSS', 'GitHub Pages'],
    gradient: 'linear-gradient(135deg, #f59e0b, #d97706)',
    icon: 'DA',
    repo: 'https://github.com/BogarAntonioReyesYam/DesarrolloAgil.github.io',
  },
  {
    title: 'Metodologías Ágiles',
    desc: 'Sitio web sobre metodologías ágiles (Scrum, Kanban, XP) con contenido educativo y diseño responsivo.',
    tags: ['HTML', 'CSS', 'GitHub Pages'],
    gradient: 'linear-gradient(135deg, #06b6d4, #0891b2)',
    icon: 'MA',
    repo: 'https://github.com/BogarAntonioReyesYam/metodologias-agiles.github.io',
  },
  {
    title: 'Formularios Web',
    desc: 'Proyecto de prácticas de formularios HTML con validación, diseño y estilos personalizados.',
    tags: ['HTML', 'CSS', 'Formularios'],
    gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
    icon: 'FW',
    repo: 'https://github.com/BogarAntonioReyesYam/formularios.github.io',
  },
  {
    title: 'Primera Práctica con Git',
    desc: 'Mi primera práctica con Git y GitHub. Aprendizaje de control de versiones, ramas y colaboración.',
    tags: ['Git', 'GitHub'],
    gradient: 'linear-gradient(135deg, #f43f5e, #e11d48)',
    icon: 'GP',
    repo: 'https://github.com/BogarAntonioReyesYam/practicaunid',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <span className="section-label">Proyectos</span>
        <h2 className="section-title">Mis Proyectos en GitHub</h2>
        <p className="section-subtitle">
          Proyectos reales que he desarrollado durante mi formación académica, publicados
          en mi cuenta de GitHub.
        </p>
        <div className="projects-grid">
          {projects.map((p) => (
            <a
              key={p.title}
              href={p.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card"
            >
              <div className="project-preview" style={{ background: p.gradient }}>
                <span className="project-icon">{p.icon}</span>
              </div>
              <div className="project-body">
                <div className="project-header">
                  <h3 className="project-title">{p.title}</h3>
                  <svg className="project-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17l9.2-9.2M17 17V7.8H7.8"/>
                  </svg>
                </div>
                <p className="project-desc">{p.desc}</p>
                <div className="project-tags">
                  {p.tags.map((t) => (
                    <span key={t} className="project-tag">{t}</span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
      <style>{`
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 24px;
          margin-top: 40px;
        }
        .project-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          overflow: hidden;
          transition: var(--transition);
          display: block;
        }
        .project-card:hover {
          transform: translateY(-6px);
          border-color: var(--accent);
          box-shadow: 0 12px 40px rgba(108, 99, 255, 0.15);
        }
        .project-accent {
          height: 6px;
        }
        .project-preview {
          height: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .project-icon {
          font-size: 2rem;
          font-weight: 800;
          color: rgba(255, 255, 255, 0.9);
          letter-spacing: 2px;
        }
        .project-body {
          padding: 24px;
        }
        .project-header {
          display: flex;
          justify-content: space-between;
          align-items: start;
          margin-bottom: 10px;
        }
        .project-title {
          font-size: 1.15rem;
          font-weight: 700;
          margin: 0;
        }
        .project-arrow {
          color: var(--text-secondary);
          flex-shrink: 0;
          margin-top: 4px;
          transition: var(--transition);
        }
        .project-card:hover .project-arrow {
          color: var(--accent);
          transform: translate(2px, -2px);
        }
        .project-desc {
          font-size: 0.92rem;
          color: var(--text-secondary);
          line-height: 1.65;
          margin-bottom: 16px;
        }
        .project-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .project-tag {
          font-size: 0.75rem;
          font-weight: 500;
          padding: 4px 12px;
          border-radius: 20px;
          background: rgba(108, 99, 255, 0.1);
          color: var(--accent-light);
        }
      `}</style>
    </section>
  )
}
