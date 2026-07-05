import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { rooms } from '../data/rooms'
import { openWhatsApp, formBookingMessage } from '../whatsapp'
import Reveal from './Reveal'
import WhatsAppIcon from './WhatsAppIcon'

const inputClass =
  'w-full rounded-lg border border-charcoal/15 bg-white px-4 py-3 text-charcoal ' +
  'focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/30'

export default function BookingForm() {
  const [room, setRoom] = useState(rooms[0].name)
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(2)
  const [name, setName] = useState('')

  const today = new Date().toISOString().split('T')[0]

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    // No backend — build a WhatsApp message and open wa.me.
    const message = formBookingMessage({ room, checkIn, checkOut, guests, name })
    openWhatsApp(message)
  }

  return (
    <section id="booking" className="bg-sand/30 py-24">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow mb-3">Reserve your stay</p>
          <h2 className="section-title mb-5">Book directly on WhatsApp</h2>
          <p className="mb-6 max-w-md text-charcoal/75 leading-relaxed">
            Fill in your details and we'll open WhatsApp with your request ready
            to send. No accounts, no payment online — just a quick message and a
            friendly reply. It works on both mobile and desktop.
          </p>
          <img
            src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=80"
            alt="Sunlit villa room"
            loading="lazy"
            className="hidden h-72 w-full rounded-2xl object-cover shadow-lg lg:block"
          />
        </Reveal>

        <Reveal delay={0.15}>
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-2xl bg-white p-7 shadow-xl sm:p-9"
          >
            <div>
              <label className="mb-1.5 block text-sm font-medium text-charcoal">
                Room
              </label>
              <select
                value={room}
                onChange={(e) => setRoom(e.target.value)}
                className={inputClass}
              >
                {rooms.map((r) => (
                  <option key={r.id} value={r.name}>
                    {r.name} — €{r.price}/night
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-charcoal">
                  Check-in
                </label>
                <input
                  type="date"
                  required
                  min={today}
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-charcoal">
                  Check-out
                </label>
                <input
                  type="date"
                  required
                  min={checkIn || today}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-charcoal">
                  Guests
                </label>
                <input
                  type="number"
                  min={1}
                  max={12}
                  required
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-charcoal">
                  Your name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn btn-whatsapp w-full text-base"
            >
              <WhatsAppIcon />
              Send booking request on WhatsApp
            </motion.button>

            <p className="text-center text-xs text-charcoal/50">
              You'll be redirected to WhatsApp with your request pre-filled.
              Nothing is sent until you press send.
            </p>
          </motion.form>
        </Reveal>
      </div>
    </section>
  )
}
