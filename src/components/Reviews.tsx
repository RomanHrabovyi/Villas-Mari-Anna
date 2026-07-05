import { motion } from 'framer-motion'
import { reviews } from '../data/reviews'
import Reveal from './Reveal'

function Stars({ count }: { count: number }) {
  return (
    <div className="mb-3 text-terracotta" aria-label={`${count} out of 5 stars`}>
      {'★'.repeat(count)}
      <span className="text-charcoal/20">{'★'.repeat(5 - count)}</span>
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="reviews" className="bg-sea-deep py-24 text-cream">
      <div className="container-x">
        <Reveal className="mb-14 text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.25em] text-sand">
            Kind words
          </p>
          <h2 className="section-title text-cream">Guest Reviews</h2>
        </Reveal>

        <motion.div
          className="grid gap-6 md:grid-cols-2"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {reviews.map((r) => (
            <motion.blockquote
              key={r.name}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="rounded-2xl bg-cream/5 p-7 ring-1 ring-cream/10 backdrop-blur"
            >
              <Stars count={r.rating} />
              <p className="mb-5 text-lg font-light leading-relaxed text-cream/90">
                “{r.text}”
              </p>
              <footer className="text-sm">
                <span className="font-semibold text-cream">{r.name}</span>
                <span className="text-cream/60"> · {r.country}</span>
              </footer>
            </motion.blockquote>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
