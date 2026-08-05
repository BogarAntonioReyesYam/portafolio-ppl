import { useState, useEffect } from 'react'

const navLinks = [
  { label: "Inicio", id: "home" },
  { label: "Proyectos", id: "work" },
  { label: "Sobre mí", id: "about" },
]

export default function Navbar() {
  const [scrollY, setScrollY] = useState(0)
  const [active, setActive] = useState("Home")

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    setActive(id)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4">
      <div
        className={`inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface px-2 py-2 transition-shadow duration-300 ${
          scrollY > 100 ? 'shadow-md shadow-black/10' : ''
        }`}
      >
        <button
          onClick={() => scrollTo("Home")}
          className="relative w-9 h-9 rounded-full p-[2px] shrink-0 hover:scale-110 transition-transform duration-300 group"
        >
          <div className="absolute inset-0 rounded-full accent-gradient opacity-100 group-hover:opacity-0 transition-opacity duration-300" />
          <div
            className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ background: 'linear-gradient(270deg, #89AACC 0%, #4E85BF 100%)' }}
          />
          <div className="relative w-full h-full rounded-full bg-bg flex items-center justify-center">
            <span className="font-display italic text-[13px] text-text-primary">BA</span>
          </div>
        </button>

        <div className="w-px h-5 bg-stroke mx-1 hidden md:block" />

        {navLinks.map((link) => (
          <button
            key={link.id}
            onClick={() => scrollTo(link.id)}
            className={`text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-all duration-200 ${
              active === link.id
                ? 'text-text-primary bg-stroke/50'
                : 'text-muted hover:text-text-primary hover:bg-stroke/50'
            }`}
          >
            {link.label}
          </button>
        ))}

        <div className="w-px h-5 bg-stroke mx-1 hidden md:block" />

        <a
          href="mailto:antonioyam890@gmail.com"
          className="relative text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 group overflow-hidden"
        >
          <span
            className="absolute rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ inset: '-2px' }}
          />
          <span className="relative bg-surface rounded-full backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 inline-flex items-center gap-1">
            Contacto <span>↗</span>
          </span>
        </a>
      </div>
    </nav>
  )
}
