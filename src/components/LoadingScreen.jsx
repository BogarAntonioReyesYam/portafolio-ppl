import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const techs = [
  { name: 'React', color: '#61dafb', orbit: 1, speed: 12, start: 0 },
  { name: 'JS', color: '#f7df1e', orbit: 1, speed: 12, start: 120 },
  { name: 'HTML', color: '#e34f26', orbit: 2, speed: 18, start: 45 },
  { name: 'CSS', color: '#264de4', orbit: 2, speed: 18, start: 200 },
  { name: 'Git', color: '#f05032', orbit: 3, speed: 25, start: 90 },
  { name: 'Node', color: '#339933', orbit: 3, speed: 25, start: 270 },
  { name: 'Vercel', color: '#ffffff', orbit: 4, speed: 35, start: 30 },
  { name: 'Tailwind', color: '#06b6d4', orbit: 4, speed: 35, start: 180 },
]

const orbitSizes = [0, 80, 130, 190, 260]

export default function LoadingScreen({ onComplete }) {
  const [count, setCount] = useState(0)
  const [techIndex, setTechIndex] = useState(0)
  const rafRef = useRef(null)
  const startTimeRef = useRef(null)

  useEffect(() => {
    const duration = 3000

    const animate = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp
      const elapsed = timestamp - startTimeRef.current
      const progress = Math.min(elapsed / duration, 1)
      setCount(Math.floor(progress * 100))

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate)
      } else {
        setTimeout(() => onComplete(), 500)
      }
    }

    rafRef.current = requestAnimationFrame(animate)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [onComplete])

  useEffect(() => {
    const interval = setInterval(() => {
      setTechIndex((prev) => (prev + 1) % techs.length)
    }, 700)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 z-[9999] bg-bg flex flex-col justify-between overflow-hidden">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="absolute top-6 left-6 md:top-10 md:left-10 flex items-center gap-3 z-10"
      >
        <div className="w-8 h-8 rounded-full border-2 border-accent flex items-center justify-center">
          <span className="font-display italic text-[11px] text-accent">BA</span>
        </div>
        <span className="text-xs text-muted uppercase tracking-[0.3em]">
          Portafolio
        </span>
      </motion.div>

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative" style={{ width: 520, height: 520 }}>
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="absolute rounded-full border border-stroke/20"
              style={{
                width: orbitSizes[i] * 2,
                height: orbitSizes[i] * 2,
                top: `calc(50% - ${orbitSizes[i]}px)`,
                left: `calc(50% - ${orbitSizes[i]}px)`,
              }}
            />
          ))}

          <div
            className="absolute rounded-full"
            style={{
              width: 16,
              height: 16,
              top: 'calc(50% - 8px)',
              left: 'calc(50% - 8px)',
              background: 'radial-gradient(circle, #fff 0%, #6c63ff 50%, transparent 70%)',
              boxShadow: '0 0 30px rgba(108, 99, 255, 0.6), 0 0 60px rgba(108, 99, 255, 0.3)',
            }}
          />

          {techs.map((tech, i) => {
            const size = orbitSizes[tech.orbit]
            return (
              <motion.div
                key={tech.name}
                className="absolute flex items-center justify-center"
                style={{
                  width: 32,
                  height: 32,
                  top: 'calc(50% - 16px)',
                  left: 'calc(50% - 16px)',
                  originX: '50%',
                  originY: '50%',
                }}
                animate={{
                  rotate: [tech.start, tech.start + 360],
                }}
                transition={{
                  rotate: {
                    duration: tech.speed,
                    repeat: Infinity,
                    ease: 'linear',
                  },
                }}
              >
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center text-[8px] font-bold"
                  style={{
                    background: `${tech.color}22`,
                    border: `1.5px solid ${tech.color}66`,
                    color: tech.color,
                    boxShadow: `0 0 12px ${tech.color}40`,
                    transform: `rotate(-${tech.start}deg)`,
                  }}
                >
                  {tech.name.slice(0, 2)}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={techIndex}
            initial={{ y: 20, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -20, opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-48 md:mt-56"
          >
            <span
              className="text-lg md:text-xl font-medium tracking-wide"
              style={{ color: techs[techIndex].color }}
            >
              {techs[techIndex].name}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-xs text-muted/50 tracking-widest"
        >
          Bogar Antonio Reyes Yam
        </motion.div>
      </div>

      <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 z-10">
        <div className="text-5xl md:text-7xl font-display text-text-primary tabular-nums">
          {String(count).padStart(3, "0")}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-stroke/30 z-10">
        <motion.div
          className="h-full origin-left"
          style={{
            transform: `scaleX(${count / 100})`,
            background: 'linear-gradient(90deg, #6c63ff, #ff6b9d)',
            boxShadow: '0 0 12px rgba(108, 99, 255, 0.4)',
          }}
        />
      </div>
    </div>
  )
}
