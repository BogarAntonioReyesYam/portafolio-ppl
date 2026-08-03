import { motion } from 'framer-motion'

const entries = [
  {
    title: "Anuncio de CriticPixel en TikTok",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=200&q=80",
    readTime: "Video",
    date: "2026",
    url: "https://www.tiktok.com/@criticpixel/video/7669657479822724359",
  },
  {
    title: "Mi experiencia con CriticPixel",
    image: "https://img.youtube.com/vi/DPrzkfuQ3LE/mqdefault.jpg",
    readTime: "Video",
    date: "2026",
    url: "https://youtu.be/DPrzkfuQ3LE",
  },
  {
    title: "Tutorial - Formularios Web con HTML y CSS",
    image: "https://img.youtube.com/vi/-nTUQiOWqVs/mqdefault.jpg",
    readTime: "Video",
    date: "2025",
    url: "https://youtu.be/-nTUQiOWqVs",
  },
  {
    title: "Formularios Web - Proyecto final",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=200&q=80",
    readTime: "Proyecto",
    date: "2025",
    url: "https://github.com/BogarAntonioReyesYam/formularios.github.io",
  },
  {
    title: "Metodologías Ágiles - Scrum, Kanban, XP",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=200&q=80",
    readTime: "Proyecto",
    date: "2025",
    url: "https://github.com/BogarAntonioReyesYam/metodologias-agiles.github.io",
  },
  {
    title: "Primera práctica con Git y GitHub",
    image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=200&q=80",
    readTime: "Proyecto",
    date: "2025",
    url: "https://github.com/BogarAntonioReyesYam/practicaunid",
  },
]

export default function Journal() {
  return (
    <section className="bg-bg py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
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
        </motion.div>

        <div className="flex flex-col gap-3">
          {entries.map((entry, i) => (
            <motion.a
              key={entry.title}
              href={entry.url}
              target="_blank"
              rel="noopener noreferrer"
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
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
