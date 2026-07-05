export interface Room {
  id: string
  name: string
  description: string
  price: number // per night, EUR
  capacity: number
  amenities: string[]
  image: string
}

export const rooms: Room[] = [
  {
    id: 'sea-view-suite',
    name: 'Sea View Suite',
    description:
      'Our signature suite with a private balcony framing the Ionian Sea. Wake to sunrise over the water and unwind on your own terrace at dusk.',
    price: 180,
    capacity: 2,
    amenities: ['Sea view', 'Private balcony', 'King bed', 'Air conditioning', 'En-suite bath'],
    image:
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'garden-double',
    name: 'Garden Double',
    description:
      'A serene room opening onto the olive garden. Dappled light, birdsong, and the scent of citrus make this a calm coastal hideaway.',
    price: 120,
    capacity: 2,
    amenities: ['Garden access', 'Queen bed', 'Air conditioning', 'Rain shower', 'Free Wi-Fi'],
    image:
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'family-terrace',
    name: 'Family Terrace Room',
    description:
      'Spacious room with a large shared terrace, perfect for families. Two comfortable beds and room to spread out after a day at the beach.',
    price: 160,
    capacity: 4,
    amenities: ['Terrace', '2 double beds', 'Air conditioning', 'Mini kitchen', 'Sea glimpse'],
    image:
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'poolside-studio',
    name: 'Poolside Studio',
    description:
      'Step straight from your door to the infinity pool. A bright, breezy studio designed for slow mornings and long swims.',
    price: 140,
    capacity: 2,
    amenities: ['Pool access', 'Queen bed', 'Kitchenette', 'Air conditioning', 'Sun loungers'],
    image:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'rooftop-loft',
    name: 'Rooftop Loft',
    description:
      'Our top-floor loft with panoramic rooftop views of the coastline. The best seat in the house for Riviera sunsets.',
    price: 200,
    capacity: 3,
    amenities: ['Panoramic view', 'King + sofa bed', 'Rooftop lounge', 'Air conditioning', 'Espresso bar'],
    image:
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'olive-cottage',
    name: 'Olive Cottage',
    description:
      'A private stone cottage tucked among the olive trees. Rustic charm with modern comfort for a truly secluded stay.',
    price: 170,
    capacity: 3,
    amenities: ['Private cottage', 'King bed', 'Kitchen', 'Patio', 'Air conditioning'],
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
  },
]
