# Villas Mari Anna 🏖️

A warm, Mediterranean single-page website for booking rooms at a boutique
villa on the **Albanian Riviera**. Built as a fully **static site** — there is
**no backend and no database**. Every booking action opens **WhatsApp** with a
pre-filled message, so guests can reserve in a couple of taps on mobile or
desktop.

## ✨ Features

- **Hero** with animated intro and a "Book on WhatsApp" call to action
- **About** section with description, location, and an embedded Google Map
- **Rooms** — cards with photo, price/night, capacity, amenities, and a
  per-room "Book this room" button that pre-fills the room name in WhatsApp
- **Photo gallery** with staggered reveal animation
- **Guest reviews**
- **Booking form** (room, check-in, check-out, guests, name) that builds a
  WhatsApp message and opens `wa.me` — nothing is sent to any server
- **Footer** with contact details and a WhatsApp link
- Smooth scroll-reveal, hover, and stagger animations via **Framer Motion**

## 🧱 Tech stack

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) (dev server & build)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)

No server, no API, no database.

## 🚀 Getting started

You need [Node.js](https://nodejs.org/) 18+ installed.

```bash
npm install     # install dependencies
npm run dev     # start the dev server (http://localhost:5173)
```

To build for production and preview the static output:

```bash
npm run build   # outputs to /dist
npm run preview # serve the built site locally
```

The `dist/` folder is a plain static site — deploy it to Netlify, Vercel,
GitHub Pages, or any static host.

## 📱 Changing the WhatsApp number

This is the one thing you'll almost certainly want to change.

1. Open **`src/config.ts`**.
2. Edit the `WHATSAPP_NUMBER` constant near the top of the file:

   ```ts
   // Full international format, digits only — no "+", spaces, or dashes.
   // Example: +355 69 123 4567  ->  '355691234567'
   export const WHATSAPP_NUMBER = '355000000000'
   ```

That single constant is used by every "Book" button, the booking form, and the
footer link. You can also update the villa name, location, email, map, and
social links in the same `VILLA` object.

## 🔗 How the WhatsApp links work

All messages are URL-encoded and opened via the standard `wa.me` link, which
works on both mobile and desktop:

```
https://wa.me/<NUMBER>?text=<URL_ENCODED_MESSAGE>
```

The helpers live in **`src/whatsapp.ts`**:

- **General button** → `"Hi! I'd like to know more about availability at Villas Mari Anna."`
- **Per-room button** → `"Hi! I'd like to book the [Room Name]."`
- **Booking form** →
  `"Hi! I'd like to book [Room] from [check-in] to [check-out] for [guests] guests. My name is [name]."`

## 🗂️ Editing content

- **Rooms:** `src/data/rooms.ts`
- **Gallery images:** `src/data/gallery.ts`
- **Reviews:** `src/data/reviews.ts`
- **Villa details / WhatsApp number:** `src/config.ts`

Placeholder photos come from [Unsplash](https://unsplash.com/); swap in your own
image URLs anytime.

## 📁 Project structure

```
src/
  components/     UI sections (Hero, Rooms, Gallery, BookingForm, ...)
  data/           rooms, gallery, reviews content
  config.ts       WhatsApp number + villa details  ← edit me
  whatsapp.ts     wa.me link builders
  App.tsx         page composition
```

---

Made with warmth for the Albanian coast. 🌊
