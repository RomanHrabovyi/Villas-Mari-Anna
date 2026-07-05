import { motion } from 'framer-motion'
import { VILLA } from '../config'
import { openWhatsApp, generalBookingMessage } from '../whatsapp'
import WhatsAppIcon from './WhatsAppIcon'

const HERO_IMG =
  'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=2000&q=80'

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${HERO_IMG})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/30 to-charcoal/70" />

      <div className="container-x relative z-10 text-cream">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-4 text-xs uppercase tracking-[0.3em] text-sand"
        >
          {VILLA.location} · Est. 2014
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="max-w-3xl text-5xl font-semibold leading-tight sm:text-6xl md:text-7xl"
        >
          {VILLA.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-6 max-w-xl text-lg font-light text-cream/90 sm:text-xl"
        >
          {VILLA.tagline}. Sunlit rooms, an infinity pool that meets the sea,
          and warm, personal hospitality on Albania's most beautiful coast.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-9 flex flex-wrap gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => openWhatsApp(generalBookingMessage())}
            className="btn btn-whatsapp text-base"
          >
            <WhatsAppIcon />
            Book on WhatsApp
          </motion.button>
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            href="#rooms"
            className="btn border border-cream/40 text-cream hover:bg-cream hover:text-charcoal"
          >
            Explore Rooms
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
      >
        <span className="block h-10 w-6 rounded-full border-2 border-cream/60" />
      </motion.a>
    </section>
  )
}
