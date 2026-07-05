import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { VILLA } from '../config'
import { openWhatsApp, generalBookingMessage } from '../whatsapp'
import WhatsAppIcon from './WhatsAppIcon'

const links = [
  { href: '#about', label: 'About' },
  { href: '#rooms', label: 'Rooms' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#booking', label: 'Booking' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-cream/95 shadow-sm backdrop-blur' : 'bg-transparent'
      }`}
    >
      <nav className="container-x flex items-center justify-between py-4">
        <a
          href="#home"
          className={`font-serif text-xl font-semibold tracking-wide ${
            scrolled ? 'text-charcoal' : 'text-cream'
          }`}
        >
          {VILLA.name}
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`text-sm tracking-wide transition-colors hover:text-terracotta ${
                  scrolled ? 'text-charcoal' : 'text-cream'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <button
              onClick={() => openWhatsApp(generalBookingMessage())}
              className="btn btn-whatsapp px-5 py-2"
            >
              <WhatsAppIcon />
              Book
            </button>
          </li>
        </ul>

        <button
          className="md:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <div className="space-y-1.5">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={`block h-0.5 w-6 rounded transition-colors ${
                  scrolled ? 'bg-charcoal' : 'bg-cream'
                }`}
              />
            ))}
          </div>
        </button>
      </nav>

      {open && (
        <motion.ul
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          className="overflow-hidden bg-cream md:hidden"
        >
          {links.map((l) => (
            <li key={l.href} className="border-b border-charcoal/5">
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block px-6 py-3 text-charcoal hover:bg-sand/40"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="p-4">
            <button
              onClick={() => {
                setOpen(false)
                openWhatsApp(generalBookingMessage())
              }}
              className="btn btn-whatsapp w-full"
            >
              <WhatsAppIcon />
              Book on WhatsApp
            </button>
          </li>
        </motion.ul>
      )}
    </motion.header>
  )
}
