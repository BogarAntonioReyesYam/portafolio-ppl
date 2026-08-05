import { useState, useRef } from 'react'
import { motion } from 'framer-motion'

const features = [
  "Arquitectura SPA con enrutamiento del lado del cliente",
  "Consumo de APIs REST externas",
  "Diseño responsivo con estilos modernos",
  "Componentes reutilizables y modulares",
  "Despliegue continuo en Vercel",
  "Interfaz intuitiva y experiencia de usuario pulida",
]

const techs = [
  { name: 'React', color: '#61dafb', orbit: 1, speed: 8, start: 0, desc: 'Librería de interfaces' },
  { name: 'JavaScript', color: '#f7df1e', orbit: 1, speed: 8, start: 180, desc: 'Lenguaje de programación' },
  { name: 'HTML', color: '#e34f26', orbit: 2, speed: 12, start: 45, desc: 'Estructura web' },
  { name: 'CSS', color: '#264de4', orbit: 2, speed: 12, start: 225, desc: 'Estilos y diseño' },
  { name: 'Git', color: '#f05032', orbit: 3, speed: 16, start: 90, desc: 'Control de versiones' },
  { name: 'Node.js', color: '#339933', orbit: 3, speed: 16, start: 270, desc: 'Runtime de JavaScript' },
  { name: 'Vercel', color: '#ffffff', orbit: 4, speed: 20, start: 30, desc: 'Despliegue y hosting' },
  { name: 'Tailwind', color: '#06b6d4', orbit: 4, speed: 20, start: 200, desc: 'Framework CSS' },
]

const orbitRadii = [0, 70, 115, 165, 220]

export default function SPAProject() {
  const [hovered, setHovered] = useState(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const containerRef = useRef(null)

  const handleMouseMove = (e) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20
    setMousePos({ x, y })
  }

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
            {/* Galaxy Illustration */}
            <div
              className="flex items-center justify-center"
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={() => { setHovered(null); setMousePos({ x: 0, y: 0 }) }}
            >
              <div
                className="galaxy-container"
                style={{
                  transform: `perspective(600px) rotateX(${mousePos.y * 0.3}deg) rotateY(${-mousePos.x * 0.3}deg)`,
                  animationPlayState: hovered !== null ? 'paused' : 'running',
                }}
              >
                <div className="absolute inset-0 rounded-full bg-[#6c63ff]/5 blur-3xl" />
                <div className="absolute inset-4 rounded-full bg-[#ff6b9d]/5 blur-2xl" />

                <div className="galaxy-arm arm-1" />
                <div className="galaxy-arm arm-2" />
                <div className="galaxy-arm arm-3" />

                <div className="absolute inset-0 flex items-center justify-center">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="absolute rounded-full border border-white/[0.05]"
                      style={{
                        width: orbitRadii[i] * 2,
                        height: orbitRadii[i] * 2,
                      }}
                    />
                  ))}
                </div>

                {[
                  { x: '12%', y: '18%', s: 1.5, d: 3, o: 0.4 },
                  { x: '78%', y: '15%', s: 1, d: 4, o: 0.3 },
                  { x: '85%', y: '60%', s: 1.5, d: 2.5, o: 0.5 },
                  { x: '10%', y: '70%', s: 1, d: 3.5, o: 0.35 },
                  { x: '25%', y: '85%', s: 1.5, d: 4.5, o: 0.25 },
                  { x: '70%', y: '80%', s: 1, d: 3, o: 0.4 },
                  { x: '90%', y: '35%', s: 1.5, d: 2, o: 0.45 },
                  { x: '5%', y: '45%', s: 1, d: 5, o: 0.3 },
                ].map((star, i) => (
                  <div
                    key={i}
                    className="absolute rounded-full bg-white"
                    style={{
                      left: star.x,
                      top: star.y,
                      width: star.s,
                      height: star.s,
                      opacity: star.o,
                      animation: `twinkle ${star.d}s ease-in-out infinite`,
                    }}
                  />
                ))}

                <div className="galaxy-core" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-white shadow-[0_0_15px_4px_rgba(255,255,255,0.6),0_0_40px_10px_rgba(108,99,255,0.4),0_0_80px_20px_rgba(108,99,255,0.15)]" />
                </div>

                {techs.map((tech) => (
                  <div
                    key={tech.name}
                    className="orbit"
                    style={{
                      animation: `orbit-rotate ${tech.speed}s linear infinite ${tech.start > 180 ? 'reverse' : ''}`,
                      animationPlayState: hovered !== null ? 'paused' : 'running',
                    }}
                  >
                    <button
                      className="planet-btn"
                      style={{
                        position: 'absolute',
                        top: `calc(50% - ${orbitRadii[tech.orbit]}px)`,
                        left: 'calc(50% - 14px)',
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        background: `${tech.color}20`,
                        border: `2px solid ${hovered === tech.name ? tech.color : `${tech.color}50`}`,
                        boxShadow: hovered === tech.name
                          ? `0 0 20px ${tech.color}60, 0 0 40px ${tech.color}30`
                          : `0 0 8px ${tech.color}30`,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.3s ease',
                        transform: `rotate(${-tech.start}deg) scale(${hovered === tech.name ? 1.3 : 1})`,
                      }}
                      onMouseEnter={() => setHovered(tech.name)}
                      onMouseLeave={() => setHovered(null)}
                    >
                      <span
                        style={{
                          color: tech.color,
                          fontSize: 9,
                          fontWeight: 700,
                          transform: `rotate(${tech.start}deg)`,
                          lineHeight: 1,
                        }}
                      >
                        {tech.name.slice(0, 2)}
                      </span>
                    </button>
                  </div>
                ))}

                {hovered && (
                  <div
                    className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
                    style={{
                      top: 'calc(50% + 20px)',
                      animation: 'fadeIn 0.2s ease',
                    }}
                  >
                    <div className="bg-surface/90 backdrop-blur-md border border-stroke rounded-lg px-3 py-1.5 text-center whitespace-nowrap">
                      <div className="text-xs font-semibold" style={{ color: techs.find(t => t.name === hovered)?.color }}>
                        {hovered}
                      </div>
                      <div className="text-[10px] text-muted">
                        {techs.find(t => t.name === hovered)?.desc}
                      </div>
                    </div>
                  </div>
                )}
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
        .galaxy-container {
          position: relative;
          width: 280px;
          height: 280px;
          animation: galaxy-spin 60s linear infinite;
        }

        @media (min-width: 768px) {
          .galaxy-container {
            width: 320px;
            height: 320px;
          }
        }

        @keyframes galaxy-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .galaxy-arm {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 120%;
          height: 2px;
          transform-origin: left center;
          opacity: 0.12;
        }

        .arm-1 {
          background: linear-gradient(90deg, transparent, #6c63ff 20%, #ff6b9d 50%, transparent 80%);
          transform: translate(-50%, -50%) rotate(0deg);
          filter: blur(3px);
          animation: arm-pulse 6s ease-in-out infinite;
        }

        .arm-2 {
          background: linear-gradient(90deg, transparent, #ff6b9d 20%, #6c63ff 50%, transparent 80%);
          transform: translate(-50%, -50%) rotate(120deg);
          filter: blur(3px);
          animation: arm-pulse 6s ease-in-out infinite 2s;
        }

        .arm-3 {
          background: linear-gradient(90deg, transparent, #00d4ff 20%, #6c63ff 50%, transparent 80%);
          transform: translate(-50%, -50%) rotate(240deg);
          filter: blur(3px);
          animation: arm-pulse 6s ease-in-out infinite 4s;
        }

        @keyframes arm-pulse {
          0%, 100% { opacity: 0.08; }
          50% { opacity: 0.18; }
        }

        .galaxy-core {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .galaxy-core::before {
          content: '';
          position: absolute;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(108, 99, 255, 0.3), transparent 70%);
          animation: core-pulse 4s ease-in-out infinite;
        }

        @keyframes core-pulse {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.3); opacity: 1; }
        }

        .orbit {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        @keyframes orbit-rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .planet-btn:hover {
          transform: scale(1.3) !important;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateX(-50%) translateY(-4px); }
          to { opacity: 1; transform: translateX(-50%) translateY(0); }
        }

        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.5); }
        }
      `}</style>
    </section>
  )
}
