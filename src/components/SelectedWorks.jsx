import { motion } from 'framer-motion'

const projects = [
  { title: "Automotive Motion", span: "md:col-span-7", aspect: "aspect-[16/10]", image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80" },
  { title: "Urban Architecture", span: "md:col-span-5", aspect: "aspect-square", image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80" },
  { title: "Human Perspective", span: "md:col-span-5", aspect: "aspect-square", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80" },
  { title: "Brand Identity", span: "md:col-span-7", aspect: "aspect-[16/10]", image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80" },
]

export default function SelectedWorks() {
  return (
    <section id="work" className="bg-bg py-12 md:py-16">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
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
              <span className="text-xs text-muted uppercase tracking-[0.3em]">Selected Work</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              Featured <span className="font-display italic">projects</span>
            </h2>
            <p className="text-muted mt-3 max-w-md">
              A selection of projects I've worked on, from concept to launch.
            </p>
          </div>
          <button className="hidden md:inline-flex items-center gap-2 mt-6 md:mt-0 group relative rounded-full text-sm px-5 py-2.5 border border-stroke hover:border-transparent transition-all duration-300 overflow-hidden">
            <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ inset: '-2px' }} />
            <span className="relative bg-bg rounded-full px-5 py-2.5 inline-flex items-center gap-2">
              View all work <span>→</span>
            </span>
          </button>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              viewport={{ once: true, margin: "-50px" }}
              className={`group ${project.span} bg-surface border border-stroke rounded-3xl overflow-hidden cursor-pointer`}
            >
              <div className={`relative ${project.aspect} overflow-hidden`}>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 halftone-overlay" />
                <div className="absolute inset-0 bg-bg/70 opacity-0 group-hover:opacity-100 backdrop-blur-lg transition-all duration-500 flex items-center justify-center">
                  <div className="relative px-6 py-3 rounded-full overflow-hidden">
                    <span className="absolute inset-0 rounded-full accent-gradient animate-gradient-shift opacity-100" style={{ backgroundSize: '200% 200%' }} />
                    <span className="relative bg-white rounded-full px-6 py-3 inline-flex items-center gap-2 text-sm font-medium text-black">
                      View — <span className="font-display italic">{project.title}</span>
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
