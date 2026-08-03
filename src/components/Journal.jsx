import { motion } from 'framer-motion'

const entries = [
  {
    title: "The Future of Design Systems",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=200&q=80",
    readTime: "5 min read",
    date: "Jul 15, 2026",
  },
  {
    title: "Building with AI: A Practical Guide",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=200&q=80",
    readTime: "8 min read",
    date: "Jul 10, 2026",
  },
  {
    title: "Minimalism in Modern Interfaces",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&q=80",
    readTime: "4 min read",
    date: "Jul 5, 2026",
  },
  {
    title: "Typography as Art Direction",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=200&q=80",
    readTime: "6 min read",
    date: "Jul 1, 2026",
  },
]

export default function Journal() {
  return (
    <section className="bg-bg py-16 md:py-24">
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
              <span className="text-xs text-muted uppercase tracking-[0.3em]">Journal</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              Recent <span className="font-display italic">thoughts</span>
            </h2>
            <p className="text-muted mt-3 max-w-md">
              Ideas, processes, and reflections on design and technology.
            </p>
          </div>
          <button className="hidden md:inline-flex items-center gap-2 mt-6 md:mt-0 group relative rounded-full text-sm px-5 py-2.5 border border-stroke hover:border-transparent transition-all duration-300 overflow-hidden">
            <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ inset: '-2px' }} />
            <span className="relative bg-bg rounded-full px-5 py-2.5 inline-flex items-center gap-2">
              View all <span>→</span>
            </span>
          </button>
        </motion.div>

        {/* Journal Entries */}
        <div className="flex flex-col gap-3">
          {entries.map((entry, i) => (
            <motion.div
              key={entry.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex items-center gap-6 p-4 bg-surface/30 hover:bg-surface border border-stroke rounded-[40px] sm:rounded-full cursor-pointer transition-all duration-300 group"
            >
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden shrink-0">
                <img
                  src={entry.image}
                  alt={entry.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm sm:text-base font-medium truncate">{entry.title}</h3>
                <p className="text-xs text-muted mt-0.5">{entry.readTime}</p>
              </div>
              <span className="text-xs text-muted hidden sm:block shrink-0">{entry.date}</span>
              <span className="text-muted group-hover:text-text-primary transition-colors shrink-0">→</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
