import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import Hls from 'hls.js'

const socials = [
  { name: "GitHub", url: "https://github.com/BogarAntonioReyesYam" },
  { name: "LinkedIn", url: "https://linkedin.com/in/bogar-reyes-yam" },
]

const marqueeText = "BUILDING THE FUTURE \u2022 ".repeat(10)

export default function Footer() {
  const videoRef = useRef(null)
  const marqueeRef = useRef(null)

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
    if (marqueeRef.current) {
      gsap.to(marqueeRef.current, {
        xPercent: -50,
        duration: 40,
        ease: 'none',
        repeat: -1,
      })
    }
  }, [])

  return (
    <footer className="relative bg-bg pt-16 md:pt-20 pb-8 md:pb-12 overflow-hidden">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2 scale-y-[-1]"
      />
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="overflow-hidden mb-16 md:mb-24">
          <div ref={marqueeRef} className="whitespace-nowrap">
            <span className="text-6xl md:text-8xl lg:text-9xl font-display italic text-text-primary/10">
              {marqueeText}
            </span>
          </div>
        </div>

        <div className="flex flex-col items-center mb-16 md:mb-24">
          <a
            href="mailto:antonioyam890@gmail.com"
            className="group relative inline-flex items-center gap-3 rounded-full text-lg md:text-xl px-8 py-4 border border-stroke hover:border-transparent transition-all duration-300 overflow-hidden"
          >
            <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ inset: '-2px' }} />
            <span className="relative bg-bg/80 backdrop-blur-md rounded-full px-8 py-4 inline-flex items-center gap-3">
              antonioyam890@gmail.com <span>↗</span>
            </span>
          </a>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-stroke/50">
          <div className="flex items-center gap-6">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-muted hover:text-text-primary transition-colors duration-200 uppercase tracking-wider"
              >
                {social.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs text-muted">Disponible para proyectos</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
