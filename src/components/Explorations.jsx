import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const explorations = [
  { image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80", rotate: -3 },
  { image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80", rotate: 2 },
  { image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80", rotate: -2 },
  { image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&q=80", rotate: 4 },
  { image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&q=80", rotate: -4 },
  { image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80", rotate: 3 },
]

export default function Explorations() {
  const sectionRef = useRef(null)
  const pinnedRef = useRef(null)
  const col1Ref = useRef(null)
  const col2Ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        pin: pinnedRef.current,
        pinSpacing: false,
      })

      if (col1Ref.current) {
        gsap.fromTo(col1Ref.current, { y: 100 }, {
          y: -200,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        })
      }

      if (col2Ref.current) {
        gsap.fromTo(col2Ref.current, { y: -100 }, {
          y: 200,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const col1 = explorations.filter((_, i) => i % 2 === 0)
  const col2 = explorations.filter((_, i) => i % 2 === 1)

  return (
    <section ref={sectionRef} className="relative min-h-[300vh] bg-bg">
      {/* Pinned Center Content */}
      <div ref={pinnedRef} className="h-screen flex items-center justify-center z-10 relative">
        <div className="text-center px-4">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">Explorations</span>
            <div className="w-8 h-px bg-stroke" />
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4">
            Visual <span className="font-display italic">playground</span>
          </h2>
          <p className="text-muted max-w-md mx-auto mb-8">
            A collection of visual experiments, explorations, and creative play.
          </p>
          <a href="https://dribbble.com" target="_blank" rel="noreferrer" className="group relative inline-flex items-center gap-2 rounded-full text-sm px-6 py-3 border border-stroke hover:border-transparent transition-all duration-300 overflow-hidden">
            <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ inset: '-2px' }} />
            <span className="relative bg-bg rounded-full px-6 py-3 inline-flex items-center gap-2">
              Follow on Dribbble <span>→</span>
            </span>
          </a>
        </div>
      </div>

      {/* Parallax Columns */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 gap-12 md:gap-40 px-6 md:px-10 lg:px-16">
          <div ref={col1Ref} className="flex flex-col gap-12 md:gap-40 pt-40">
            {col1.map((item, i) => (
              <div
                key={i}
                className="aspect-square max-w-[320px] w-full rounded-2xl overflow-hidden pointer-events-auto cursor-pointer"
                style={{ transform: `rotate(${item.rotate}deg)` }}
              >
                <img src={item.image} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
          <div ref={col2Ref} className="flex flex-col gap-12 md:gap-40 pt-80">
            {col2.map((item, i) => (
              <div
                key={i}
                className="aspect-square max-w-[320px] w-full rounded-2xl overflow-hidden pointer-events-auto cursor-pointer"
                style={{ transform: `rotate(${item.rotate}deg)` }}
              >
                <img src={item.image} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
