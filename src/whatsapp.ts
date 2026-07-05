import { WHATSAPP_NUMBER } from './config'

/**
 * Build a wa.me link with a URL-encoded, pre-filled message.
 * Works on both mobile (opens the app) and desktop (opens WhatsApp Web).
 */
export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`
}

/** Open WhatsApp in a new tab/window with the given message. */
export function openWhatsApp(message: string): void {
  window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
}

/** Message for a generic "Book on WhatsApp" call to action. */
export function generalBookingMessage(): string {
  return "Hi! I'd like to know more about availability at Villas Mari Anna."
}

/** Message pre-filled for a specific room. */
export function roomBookingMessage(roomName: string): string {
  return `Hi! I'd like to book the ${roomName}.`
}

/** Message built from the booking form fields. */
export function formBookingMessage(fields: {
  room: string
  checkIn: string
  checkOut: string
  guests: number | string
  name: string
}): string {
  const { room, checkIn, checkOut, guests, name } = fields
  return (
    `Hi! I'd like to book ${room} from ${checkIn} to ${checkOut} ` +
    `for ${guests} guests. My name is ${name}.`
  )
}
