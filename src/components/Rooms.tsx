import { motion } from 'framer-motion'
import { rooms } from '../data/rooms'
import { openWhatsApp, roomBookingMessage } from '../whatsapp'
import Reveal from './Reveal'
import WhatsAppIcon from './WhatsAppIcon'

export default function Rooms() {
  return (
    <section id="rooms" className="bg-sand/25 py-24">
      <div className="container-x">
        <Reveal className="mb-14 text-center">
          <p className="eyebrow mb-3">Stay with us</p>
          <h2 className="section-title">Rooms &amp; Suites</h2>
          <p className="mx-auto mt-4 max-w-xl text-charcoal/70">
            Six individually styled rooms, each with its own character. Tap a
            room to book it instantly on WhatsApp.
          </p>
        </Reveal>

        <motion.div
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12 } },
          }}
        >
          {rooms.map((room) => (
            <motion.article
              key={room.id}
              variants={{
                hidden: { opacity: 0, y: 40 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              whileHover={{ y: -8 }}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-md transition-shadow hover:shadow-xl"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 rounded-full bg-charcoal/80 px-3 py-1 text-sm font-medium text-cream">
                  €{room.price}
                  <span className="text-cream/70"> / night</span>
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="font-serif text-2xl font-semibold text-charcoal">
                    {room.name}
                  </h3>
                  <span className="text-sm text-charcoal/60">
                    👤 {room.capacity}
                  </span>
                </div>
                <p className="mb-4 flex-1 text-sm leading-relaxed text-charcoal/70">
                  {room.description}
                </p>

                <ul className="mb-5 flex flex-wrap gap-2">
                  {room.amenities.map((a) => (
                    <li
                      key={a}
                      className="rounded-full bg-olive/10 px-3 py-1 text-xs font-medium text-olive-dark"
                    >
                      {a}
                    </li>
                  ))}
                </ul>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => openWhatsApp(roomBookingMessage(room.name))}
                  className="btn btn-whatsapp w-full"
                >
                  <WhatsAppIcon />
                  Book this room
                </motion.button>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
