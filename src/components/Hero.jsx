import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import Hls from 'hls.js'
import heroImg from '../assets/hero.png'

const roles = ["Estudiante de ISC", "Desarrollador Frontend", "Creador de Interfaces"]

export default function Hero() {
  const videoRef = useRef(null)
  const contentRef = useRef(null)
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const video = videoRef.current
    const src = 'https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8'

    if (Hls.isSupported()) {
      const hls = new Hls()
      hls.loadSource(src)
      hls.attachMedia(video)
      hls.on(Hls.Events.MANIFEST_PARSED, () => video.play())
      return () => hls.destroy()
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = src
      video.addEventListener('loadedmetadata', () => video.play())
    }
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('.name-reveal', { opacity: 0, y: 50, duration: 1.2, delay: 0.1 })
        .from('.blur-in', { opacity: 0, filter: 'blur(10px)', y: 20, duration: 1, stagger: 0.1, delay: 0.3 }, '-=0.8')
    }, contentRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2"
      />
      <div className="absolute inset-0 bg-black/20" />
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-bg to-transparent" />

      <div ref={contentRef} className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <div className="blur-in text-xs text-muted uppercase tracking-[0.3em] mb-6">
          Portfolio '26
        </div>

        <div className="blur-in mb-8">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-white/10 mx-auto">
            <img src={heroImg} alt="Bogar Antonio Reyes Yam" className="w-full h-full object-cover" />
          </div>
        </div>

        <h1 className="name-reveal text-5xl md:text-7xl lg:text-8xl font-display italic leading-[0.9] tracking-tight text-text-primary mb-4">
          Bogar Antonio
        </h1>
        <h1 className="name-reveal text-5xl md:text-7xl lg:text-8xl font-display italic leading-[0.9] tracking-tight text-text-primary mb-6">
          Reyes Yam
        </h1>

        <p className="text-sm md:text-base text-muted max-w-md mb-4">
          <span key={roleIndex} className="font-display italic text-text-primary animate-role-fade-in inline-block">
            {roles[roleIndex]}
          </span>
        </p>

        <p className="blur-in text-sm md:text-base text-muted max-w-lg mb-12">
          Desarrollador frontend en formación, apasionado por crear interfaces web modernas,
          funcionales y con experiencia de usuario cuidada. Me enfoco en React y el ecosistema
          JavaScript para transformar ideas en código limpio.
        </p>

        <div className="blur-in inline-flex gap-4">
          <a href="#work" className="group relative rounded-full text-sm overflow-hidden">
            <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ inset: '-2px' }} />
            <span className="relative bg-text-primary group-hover:bg-bg text-bg group-hover:text-text-primary rounded-full px-7 py-3.5 inline-block transition-colors duration-300 hover:scale-105">
              Ver proyectos
            </span>
          </a>
          <a href="mailto:antonioyam890@gmail.com" className="group relative rounded-full text-sm overflow-hidden">
            <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ inset: '-2px' }} />
            <span className="relative bg-bg border-2 border-stroke group-hover:border-transparent rounded-full px-7 py-3.5 inline-block text-text-primary transition-all duration-300 hover:scale-105">
              Contactar
            </span>
          </a>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 z-10">
        <span className="text-[10px] text-muted/60 uppercase tracking-[0.15em]">Scroll</span>
        <div className="w-px h-6 bg-stroke/40 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-text-primary/40 animate-scroll-down" />
        </div>
      </div>
    </section>
  )
}
