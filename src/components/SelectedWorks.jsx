import { motion } from 'framer-motion'

const projects = [
  {
    title: "CriticPixel",
    desc: "Plataforma de crítica y reseñas desplegada en Vercel. Interfaz moderna y funcional.",
    tags: ["JavaScript", "HTML", "CSS"],
    gradient: "linear-gradient(135deg, #6c63ff, #8b83ff)",
    icon: "CP",
    repo: "https://github.com/BogarAntonioReyesYam/criticpixel",
    span: "md:col-span-7",
    aspect: "aspect-[16/10]",
  },
  {
    title: "Sistema PRISMA",
    desc: "Sistema de gestión desarrollado en JavaScript con enfoque en administración de datos.",
    tags: ["JavaScript", "HTML", "CSS"],
    gradient: "linear-gradient(135deg, #10b981, #059669)",
    icon: "PR",
    repo: "https://github.com/BogarAntonioReyesYam/Sistema-PRISMA",
    span: "md:col-span-5",
    aspect: "aspect-square",
  },
  {
    title: "Desarrollo Ágil",
    desc: "Trabajo escolar sobre metodologías de desarrollo ágil, desplegado con GitHub Pages.",
    tags: ["HTML", "CSS", "GitHub Pages"],
    gradient: "linear-gradient(135deg, #f59e0b, #d97706)",
    icon: "DA",
    repo: "https://github.com/BogarAntonioReyesYam/DesarrolloAgil.github.io",
    span: "md:col-span-5",
    aspect: "aspect-square",
  },
  {
    title: "Metodologías Ágiles",
    desc: "Sitio web sobre Scrum, Kanban y XP con contenido educativo y diseño responsivo.",
    tags: ["HTML", "CSS", "GitHub Pages"],
    gradient: "linear-gradient(135deg, #06b6d4, #0891b2)",
    icon: "MA",
    repo: "https://github.com/BogarAntonioReyesYam/metodologias-agiles.github.io",
    span: "md:col-span-7",
    aspect: "aspect-[16/10]",
  },
]

export default function SelectedWorks() {
  return (
    <section id="work" className="bg-bg py-12 md:py-16">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em]">Proyectos</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              Proyectos <span className="font-display italic">destacados</span>
            </h2>
            <p className="text-muted mt-3 max-w-md">
              Proyectos reales que he desarrollado durante mi formación académica.
            </p>
          </div>
          <a
            href="https://github.com/BogarAntonioReyesYam"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 mt-6 md:mt-0 group relative rounded-full text-sm px-5 py-2.5 border border-stroke hover:border-transparent transition-all duration-300 overflow-hidden"
          >
            <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ inset: '-2px' }} />
            <span className="relative bg-bg rounded-full px-5 py-2.5 inline-flex items-center gap-2">
              Ver todos en GitHub <span>→</span>
            </span>
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {projects.map((project, i) => (
            <motion.a
              key={project.title}
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              viewport={{ once: true, margin: "-50px" }}
              className={`group ${project.span} bg-surface border border-stroke rounded-3xl overflow-hidden cursor-pointer block`}
            >
              <div className={`relative ${project.aspect} overflow-hidden`}>
                <div
                  className="w-full h-full flex items-center justify-center"
                  style={{ background: project.gradient }}
                >
                  <span className="text-4xl md:text-5xl font-bold text-white/90 tracking-widest">
                    {project.icon}
                  </span>
                </div>
                <div className="absolute inset-0 halftone-overlay" />
                <div className="absolute inset-0 bg-bg/70 opacity-0 group-hover:opacity-100 backdrop-blur-lg transition-all duration-500 flex flex-col items-center justify-center p-6 text-center">
                  <p className="text-sm text-muted mb-4">{project.desc}</p>
                  <div className="flex flex-wrap gap-2 justify-center mb-4">
                    {project.tags.map((t) => (
                      <span key={t} className="text-xs px-3 py-1 rounded-full bg-white/10 text-text-primary">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="relative px-6 py-3 rounded-full overflow-hidden">
                    <span className="absolute inset-0 rounded-full accent-gradient animate-gradient-shift opacity-100" style={{ backgroundSize: '200% 200%' }} />
                    <span className="relative bg-white rounded-full px-6 py-3 inline-flex items-center gap-2 text-sm font-medium text-black">
                      Ver — <span className="font-display italic">{project.title}</span>
                    </span>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
