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
  magazine: { src: unsplash('1456513080510-7bf3a84b82f8'), alt: 'An open book and reading material' },
  magazineSection: { src: unsplash('1532012197267-da84d127e765'), alt: 'Lifestyle and magazine reading' },
  travel: { src: unsplash('1469854523086-cc02fe5d8800'), alt: 'A scenic travel landscape' },
  jobs: { src: unsplash('1531482615713-2afd69097998'), alt: 'A team of colleagues working together in an office' },
  talentSearch: { src: unsplash('1521737711867-e3b97375f902'), alt: 'Professionals in a work setting' },
  prices: { src: unsplash('1542838132-92c53300491e'), alt: 'Groceries and everyday goods' },
  events: { src: unsplash('1511795409834-ef04bbd61622'), alt: 'A community event gathering' },
  people: { src: unsplash('1522071820081-009f0129c71c'), alt: 'A group of people together' },
  shop: { src: unsplash('1472851294608-062f824d29cc'), alt: 'Retail products and merchandise' },
  askKiambuRoad: { src: unsplash('1543269865-cbf427effbad'), alt: 'A community conversation' },
  about: { src: unsplash('1600880292203-757bb62b4baf'), alt: 'A team collaborating together' },
  advertise: { src: unsplash('1521791136064-7986c2920216'), alt: 'A business meeting' },
  partner: { src: unsplash('1556741533-411cf82e4e2d'), alt: 'A handshake between partners' },
  otherServices: { src: unsplash('1504328345606-18bbc8c9d7d1'), alt: 'Tools and workshop equipment' },
  listYourBusiness: { src: unsplash('1556740758-90de374c12ad'), alt: 'A small local shopfront' },
  contact: { src: 'https://images.pexels.com/photos/7432872/pexels-photo-7432872.jpeg', alt: 'A person reaching out on their phone, ready to connect' },
} as const satisfies Record<string, HeroImage>
