const skillsData = [
  { name: 'React', level: 85, color: '#61dafb' },
  { name: 'JavaScript', level: 80, color: '#f7df1e' },
  { name: 'TypeScript', level: 70, color: '#3178c6' },
  { name: 'HTML & CSS', level: 90, color: '#e34f26' },
  { name: 'Node.js', level: 65, color: '#339933' },
  { name: 'Git & GitHub', level: 75, color: '#f05032' },
  { name: 'Tailwind CSS', level: 80, color: '#06b6d4' },
  { name: 'Figma', level: 60, color: '#f24e1e' },
]

export default function Skills() {
  return (
    <section id="skills" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <span className="section-label">Habilidades</span>
        <h2 className="section-title">Tecnologías que uso</h2>
        <p className="section-subtitle">
          Herramientas y tecnologías con las que he trabajado en proyectos escolares,
          personales y clones.
        </p>
        <div className="skills-grid">
          {skillsData.map((s) => (
            <div key={s.name} className="skill-card">
              <div className="skill-header">
                <span className="skill-name">{s.name}</span>
                <span className="skill-pct">{s.level}%</span>
              </div>
              <div className="skill-bar">
                <div
                  className="skill-fill"
                  style={{ width: `${s.level}%`, background: s.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .skills-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
          margin-top: 40px;
        }
        .skill-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          padding: 20px 24px;
          transition: var(--transition);
        }
        .skill-card:hover {
          border-color: var(--accent);
        }
        .skill-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 10px;
        }
        .skill-name {
          font-weight: 600;
          font-size: 0.95rem;
        }
        .skill-pct {
          font-size: 0.85rem;
          color: var(--text-secondary);
          font-weight: 500;
        }
        .skill-bar {
          height: 8px;
          background: rgba(255,255,255,0.06);
          border-radius: 4px;
          overflow: hidden;
        }
        .skill-fill {
          height: 100%;
          border-radius: 4px;
          transition: width 1s ease;
        }
        @media (max-width: 600px) {
          .skills-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  )
}
