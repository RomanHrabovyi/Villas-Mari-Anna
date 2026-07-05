import { VILLA } from '../config'
import Reveal from './Reveal'

const features = [
  { label: 'Infinity pool', icon: '🏊' },
  { label: 'Private beach access', icon: '🏖️' },
  { label: 'Olive garden', icon: '🫒' },
  { label: 'Daily breakfast', icon: '🥐' },
]

export default function About() {
  return (
    <section id="about" className="bg-cream py-24">
      <div className="container-x grid items-center gap-14 md:grid-cols-2">
        <Reveal>
          <img
            src="https://images.unsplash.com/photo-1602002418082-a4443e081dd1?auto=format&fit=crop&w=1200&q=80"
            alt="Villa exterior with pool"
            className="h-[420px] w-full rounded-2xl object-cover shadow-xl"
            loading="lazy"
          />
        </Reveal>

        <Reveal delay={0.15}>
          <p className="eyebrow mb-3">About the villa</p>
          <h2 className="section-title mb-6">
            A quiet corner of the Albanian Riviera
          </h2>
          <p className="mb-4 text-charcoal/80 leading-relaxed">
            Set on a gentle slope above the turquoise waters of {VILLA.location},
            Villas Mari Anna is a boutique retreat of just a handful of rooms.
            Whitewashed walls, olive trees, and the sound of the sea define
            every corner of the property.
          </p>
          <p className="mb-8 text-charcoal/80 leading-relaxed">
            We keep things personal and simple — no call centres, no complicated
            portals. Choose your room, message us on WhatsApp, and we'll take
            care of the rest.
          </p>

          <ul className="grid grid-cols-2 gap-4">
            {features.map((f) => (
              <li
                key={f.label}
                className="flex items-center gap-3 rounded-xl bg-white/70 px-4 py-3 shadow-sm"
              >
                <span className="text-xl">{f.icon}</span>
                <span className="text-sm font-medium text-charcoal">
                  {f.label}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* Map */}
      <div className="container-x mt-16">
        <Reveal>
          <div className="overflow-hidden rounded-2xl shadow-lg">
            <iframe
              title="Villa location map"
              src={VILLA.mapEmbedSrc}
              className="h-[360px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <p className="mt-3 text-center text-sm text-charcoal/60">
            {VILLA.fullAddress}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
