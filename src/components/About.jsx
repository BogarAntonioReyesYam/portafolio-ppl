import { motion } from 'framer-motion'

const skills = [
  { name: 'React', level: 85, color: '#61dafb' },
  { name: 'JavaScript', level: 80, color: '#f7df1e' },
  { name: 'TypeScript', level: 70, color: '#3178c6' },
  { name: 'HTML & CSS', level: 90, color: '#e34f26' },
  { name: 'Node.js', level: 65, color: '#339933' },
  { name: 'Git & GitHub', level: 75, color: '#f05032' },
  { name: 'Tailwind CSS', level: 80, color: '#06b6d4' },
  { name: 'Figma', level: 60, color: '#f24e1e' },
]

const learning = ["React Native", "TypeScript", "Node.js", "Bases de datos", "Docker", "Testing", "Cloud Computing", "UX/UI Design"]

export default function About() {
  return (
    <section id="about" className="bg-bg py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">Sobre mí</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Conóceme <span className="font-display italic">un poco</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-muted leading-relaxed mb-6">
              Soy estudiante de Ingeniería en Sistemas Computacionales apasionado por el
              desarrollo web. Me encanta construir interfaces modernas, limpias y funcionales
              usando React y el ecosistema frontend.
            </p>
            <p className="text-muted leading-relaxed mb-6">
              A lo largo de mi formación he trabajado en diversos proyectos escolares y clones
              de aplicaciones populares que me han permitido aplicar y reforzar conceptos clave
              como componentes, estado, rutas, consumo de APIs y diseño responsivo.
            </p>
            <p className="text-muted leading-relaxed mb-8">
              Mi objetivo es seguir creciendo como desarrollador, contribuir a proyectos
              desafiantes y eventualmente especializarme en arquitectura frontend y
              experiencia de usuario.
            </p>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-text-primary mb-4">
                Áreas que quiero seguir aprendiendo
              </h3>
              <div className="flex flex-wrap gap-2">
                {learning.map((item) => (
                  <span key={item} className="text-xs px-4 py-2 rounded-full border border-stroke text-muted hover:text-text-primary hover:border-text-primary transition-colors duration-200">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-sm font-semibold uppercase tracking-wider text-text-primary mb-6">
              Tecnologías que uso
            </h3>
            {skills.map((s) => (
              <div key={s.name} className="bg-surface border border-stroke rounded-xl p-4 hover:border-text-primary/30 transition-colors duration-200">
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">{s.name}</span>
                  <span className="text-xs text-muted">{s.level}%</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{ width: `${s.level}%`, background: s.color }}
                  />
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
