import { motion } from 'framer-motion'

const features = [
  "Arquitectura SPA con enrutamiento del lado del cliente",
  "Consumo de APIs REST externas",
  "Diseño responsivo con estilos modernos",
  "Componentes reutilizables y modulares",
  "Despliegue continuo en Vercel",
  "Interfaz intuitiva y experiencia de usuario pulida",
]

export default function SPAProject() {
  return (
    <section id="spa" className="bg-bg py-16 md:py-24">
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
            <span className="text-xs text-muted uppercase tracking-[0.3em]">Proyecto Estrella</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            SPA: Aplicación de una <span className="font-display italic">Sola Página</span>
          </h2>
          <p className="text-muted mt-4 max-w-2xl leading-relaxed">
            Este es mi proyecto SPA final, donde integro todo lo aprendido: enrutamiento
            del lado del cliente, consumo de APIs, estado global y diseño responsivo.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-surface border border-stroke rounded-3xl p-6 md:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Illustration */}
            <div className="flex items-center justify-center">
              <div className="relative w-64 h-64 md:w-72 md:h-72">
                {/* Rings */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="absolute w-32 h-32 md:w-36 md:h-36 rounded-full border border-stroke/40" />
                  <div className="absolute w-48 h-48 md:w-52 md:h-52 rounded-full border border-stroke/30" />
                  <div className="absolute w-64 h-64 md:w-72 md:h-72 rounded-full border border-stroke/20" />
                </div>
                {/* Dots */}
                <div className="absolute w-3 h-3 rounded-full bg-[#6c63ff] top-[15%] left-[20%] animate-[float_4s_ease-in-out_infinite]" />
                <div className="absolute w-2.5 h-2.5 rounded-full bg-[#ff6b9d] top-[30%] right-[15%] animate-[float_4s_ease-in-out_infinite_0.3s]" />
                <div className="absolute w-2 h-2 rounded-full bg-[#f59e0b] bottom-[25%] left-[30%] animate-[float_4s_ease-in-out_infinite_0.6s]" />
                <div className="absolute w-2 h-2 rounded-full bg-[#00d4ff] bottom-[35%] right-[25%] animate-[float_4s_ease-in-out_infinite_0.9s]" />
              </div>
            </div>

            {/* Info */}
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-6">CriticPixel</h3>

              <div className="space-y-4 mb-6">
                <div className="bg-bg border border-stroke rounded-xl p-5">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#6c63ff] mb-2">
                    Problema que resuelve
                  </span>
                  <p className="text-sm text-muted leading-relaxed">
                    No existía una plataforma sencilla donde los usuarios pudieran compartir
                    críticas y reseñas de contenido digital de forma rápida, visual e interactiva.
                  </p>
                </div>
                <div className="bg-bg border border-stroke rounded-xl p-5">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#6c63ff] mb-2">
                    Público objetivo
                  </span>
                  <p className="text-sm text-muted leading-relaxed">
                    Usuarios de internet interesados en leer y escribir reseñas sobre películas,
                    series, juegos y contenido digital.
                  </p>
                </div>
              </div>

              <p className="text-muted leading-relaxed mb-6">
                Mi proyecto SPA final: una plataforma de crítica y reseñas desplegada
                en Vercel. Integra todo lo aprendido durante la carrera.
              </p>

              <ul className="space-y-2.5 mb-6">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-muted">
                    <span className="text-[#6c63ff] mt-0.5 shrink-0">▹</span>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-3 mb-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Estado actual
                </span>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#10b981]/15 text-[#10b981]">
                  Desplegado y funcional
                </span>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {["JavaScript", "HTML", "CSS", "Vercel"].map((t) => (
                  <span key={t} className="text-xs font-medium px-4 py-2 rounded-full bg-[#6c63ff]/10 text-[#8b83ff]">
                    {t}
                  </span>
                ))}
              </div>

              <a
                href="https://criticpixel.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#6c63ff]/20"
                style={{ background: 'linear-gradient(135deg, #6c63ff, #ff6b9d)' }}
              >
                Ver proyecto en vivo <span>↗</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-16px); }
        }
      `}</style>
    </section>
  )
}
