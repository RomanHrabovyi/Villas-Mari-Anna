import { VILLA } from '../config'
import { buildWhatsAppUrl, generalBookingMessage } from '../whatsapp'
import WhatsAppIcon from './WhatsAppIcon'

export default function Footer() {
  return (
    <footer id="contact" className="bg-charcoal py-16 text-cream">
      <div className="container-x grid gap-10 md:grid-cols-3">
        <div>
          <h3 className="mb-3 font-serif text-2xl font-semibold">
            {VILLA.name}
          </h3>
          <p className="max-w-xs text-sm leading-relaxed text-cream/70">
            {VILLA.tagline}. We look forward to welcoming you to {VILLA.location}.
          </p>
        </div>

        <div className="text-sm">
          <h4 className="mb-3 text-xs uppercase tracking-[0.2em] text-sand">
            Contact
          </h4>
          <ul className="space-y-2 text-cream/80">
            <li>{VILLA.fullAddress}</li>
            <li>
              <a href={`mailto:${VILLA.email}`} className="hover:text-terracotta">
                {VILLA.email}
              </a>
            </li>
            <li>
              <a
                href={buildWhatsAppUrl(generalBookingMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-terracotta"
              >
                <WhatsAppIcon />
                {VILLA.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>

        <div className="text-sm">
          <h4 className="mb-3 text-xs uppercase tracking-[0.2em] text-sand">
            Follow
          </h4>
          <ul className="space-y-2 text-cream/80">
            <li>
              <a href={VILLA.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-terracotta">
                Instagram
              </a>
            </li>
            <li>
              <a href={VILLA.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-terracotta">
                Facebook
              </a>
            </li>
          </ul>

          <a
            href={buildWhatsAppUrl(generalBookingMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp mt-5"
          >
            <WhatsAppIcon />
            Book on WhatsApp
          </a>
        </div>
      </div>

      <div className="container-x mt-12 border-t border-cream/10 pt-6 text-center text-xs text-cream/50">
        © {new Date().getFullYear()} {VILLA.name}. All rights reserved.
      </div>
    </footer>
  )
}
