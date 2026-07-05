import { motion } from 'framer-motion'
import { gallery } from '../data/gallery'
import Reveal from './Reveal'

export default function Gallery() {
  return (
    <section id="gallery" className="bg-cream py-24">
      <div className="container-x">
        <Reveal className="mb-14 text-center">
          <p className="eyebrow mb-3">Moments</p>
          <h2 className="section-title">Photo Gallery</h2>
        </Reveal>

        <motion.div
          className="grid grid-cols-2 gap-4 md:grid-cols-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } },
          }}
        >
          {gallery.map((img, i) => (
            <motion.figure
              key={img.src}
              variants={{
                hidden: { opacity: 0, scale: 0.9 },
                show: { opacity: 1, scale: 1, transition: { duration: 0.45 } },
              }}
              whileHover={{ scale: 1.03 }}
              className={`overflow-hidden rounded-xl shadow-sm ${
                i % 5 === 0 ? 'row-span-2 md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
