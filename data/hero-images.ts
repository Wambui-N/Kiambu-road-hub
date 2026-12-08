export interface HeroImage {
  src: string
  alt: string
}

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=80`

/**
 * Hero photos for PageHero, keyed by a short semantic id (not by route —
 * dynamic pages like /directory/[category] share one entry for now).
 *
 * Every id below except `home` is stock photography, a placeholder until
 * the client supplies real photos — swapping any entry here for a real
 * photo later is a one-line change with no layout shift. Every URL was
 * curl-verified (200) when added.
 */
export const HERO_IMAGES = {
  home: { src: '/hero.jpg', alt: 'Kiambu Road, Nairobi' },
  directory: { src: unsplash('1441986300917-64674bd600d8'), alt: 'Local storefronts along a business district' },
  category: { src: unsplash('1555529669-e69e7aa0ba9a'), alt: 'A busy local market' },
  magazine: { src: 'https://images.pexels.com/photos/4271613/pexels-photo-4271613.jpeg', alt: 'Open magazine pages' },
  travel: { src: unsplash('1469854523086-cc02fe5d8800'), alt: 'A scenic travel landscape' },
  jobs: { src: unsplash('1531482615713-2afd69097998'), alt: 'A team of colleagues working together in an office' },
  talentSearch: { src: unsplash('1521737711867-e3b97375f902'), alt: 'Professionals in a work setting' },
  prices: { src: unsplash('1542838132-92c53300491e'), alt: 'Groceries and everyday goods' },
  events: { src: 'https://images.pexels.com/photos/35138560/pexels-photo-35138560.jpeg', alt: 'An expo hall with booths and attendees' },
  people: { src: 'https://images.pexels.com/photos/8124246/pexels-photo-8124246.jpeg', alt: 'Two colleagues reviewing documents together' },
  shop: { src: 'https://images.pexels.com/photos/33337874/pexels-photo-33337874.jpeg', alt: 'A colourful display of beaded bracelets' },
  askKiambuRoad: { src: 'https://images.pexels.com/photos/40592783/pexels-photo-40592783.jpeg', alt: 'A group stacking their hands together in unity' },
  about: { src: unsplash('1600880292203-757bb62b4baf'), alt: 'A team collaborating together' },
  advertise: { src: unsplash('1521791136064-7986c2920216'), alt: 'A business meeting' },
  partner: { src: unsplash('1556741533-411cf82e4e2d'), alt: 'A handshake between partners' },
  otherServices: { src: unsplash('1504328345606-18bbc8c9d7d1'), alt: 'Tools and workshop equipment' },
  listYourBusiness: { src: unsplash('1556740758-90de374c12ad'), alt: 'A small local shopfront' },
  contact: { src: 'https://images.pexels.com/photos/7432872/pexels-photo-7432872.jpeg', alt: 'A person reaching out on their phone, ready to connect' },
} as const satisfies Record<string, HeroImage>

/**
 * One hero photo per Magazine section, keyed by the section's slug
 * (see JOURNAL_SECTIONS in data/seed/categories.ts). Health Digest has its
 * own bespoke solid-colour hero instead of a photo, so it has no entry here.
 */
export const MAGAZINE_SECTION_IMAGES: Record<string, HeroImage> = {
  'dear-doctor': { src: 'https://images.pexels.com/photos/4989130/pexels-photo-4989130.jpeg', alt: "A doctor's hands holding a stethoscope" },
  'this-n-that': { src: 'https://images.pexels.com/photos/6210605/pexels-photo-6210605.jpeg', alt: 'Two friends taking in a Nairobi sunset from a rooftop balcony' },
  'prayer-verse': { src: 'https://images.pexels.com/photos/6860482/pexels-photo-6860482.jpeg', alt: 'A hand turning the pages of a Bible' },
  'inspiration': { src: 'https://images.pexels.com/photos/8970173/pexels-photo-8970173.jpeg', alt: 'A sunset glowing through the trees' },
  'e-books': { src: 'https://images.pexels.com/photos/9490662/pexels-photo-9490662.jpeg', alt: 'A stack of books on a table' },
  'kiambu-here-n-there': { src: 'https://images.pexels.com/photos/36341341/pexels-photo-36341341.jpeg', alt: 'A safari vehicle on a dirt road through the bush' },
  'nature-trivia': { src: 'https://images.pexels.com/photos/9491008/pexels-photo-9491008.jpeg', alt: 'Hands linked together in a show of unity' },
  'business-notes': { src: 'https://images.pexels.com/photos/936137/pexels-photo-936137.jpeg', alt: 'Reading the business section of a newspaper' },
  'business-opportunities': { src: 'https://images.pexels.com/photos/9432945/pexels-photo-9432945.jpeg', alt: 'A group collaborating around a laptop' },
}
