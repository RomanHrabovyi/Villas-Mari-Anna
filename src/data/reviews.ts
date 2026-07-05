export interface Review {
  name: string
  country: string
  rating: number
  text: string
}

export const reviews: Review[] = [
  {
    name: 'Elena & Marco',
    country: 'Italy',
    rating: 5,
    text: 'The most beautiful stay of our summer. The Sea View Suite balcony at sunset is unforgettable, and booking through WhatsApp took two minutes.',
  },
  {
    name: 'Sophie Laurent',
    country: 'France',
    rating: 5,
    text: 'Warm, personal hospitality and spotless rooms. The infinity pool is exactly like the photos. We are already planning to return next year.',
  },
  {
    name: 'James Whitfield',
    country: 'United Kingdom',
    rating: 5,
    text: 'A hidden gem in Ksamil. Quiet, elegant, and just steps from the clearest water I have ever swum in. Highly recommended.',
  },
  {
    name: 'Anna Kovač',
    country: 'Croatia',
    rating: 5,
    text: 'We stayed in the Family Terrace Room with our kids — spacious, comfortable and the hosts thought of everything. Truly a home away from home.',
  },
]
