export interface HeroImage {
  src: string
  alt: string
}

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=80`
const pexels = (id: string) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600`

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
  directory: { src: pexels('11176866'), alt: 'Local storefronts along a business district' },
  category: { src: unsplash('1555529669-e69e7aa0ba9a'), alt: 'A busy local market' },
  magazine: { src: pexels('3697718'), alt: 'A stack of magazines' },
  travel: { src: unsplash('1469854523086-cc02fe5d8800'), alt: 'A scenic travel landscape' },
  jobs: { src: unsplash('1531482615713-2afd69097998'), alt: 'A team of colleagues working together in an office' },
  talentSearch: { src: unsplash('1521737711867-e3b97375f902'), alt: 'Professionals in a work setting' },
  prices: { src: unsplash('1542838132-92c53300491e'), alt: 'Groceries and everyday goods' },
  events: { src: pexels('35138560'), alt: 'An expo hall with booths and attendees' },
  people: { src: pexels('8124246'), alt: 'Two colleagues reviewing documents together' },
  shop: { src: pexels('33337874'), alt: 'A colourful display of beaded bracelets' },
  askKiambuRoad: { src: pexels('40592783'), alt: 'A group stacking their hands together in unity' },
  about: { src: unsplash('1600880292203-757bb62b4baf'), alt: 'A team collaborating together' },
  advertise: { src: unsplash('1521791136064-7986c2920216'), alt: 'A business meeting' },
  partner: { src: unsplash('1556741533-411cf82e4e2d'), alt: 'A handshake between partners' },
  otherServices: { src: unsplash('1504328345606-18bbc8c9d7d1'), alt: 'Tools and workshop equipment' },
  listYourBusiness: { src: unsplash('1556740758-90de374c12ad'), alt: 'A small local shopfront' },
  contact: { src: pexels('7432872'), alt: 'A person reaching out on their phone, ready to connect' },
} as const satisfies Record<string, HeroImage>

/**
 * One hero photo per Magazine section, keyed by the section's slug
 * (see JOURNAL_SECTIONS in data/seed/categories.ts). Health Digest has its
 * own bespoke solid-colour hero instead of a photo, so it has no entry here.
 */
/**
 * One hero photo per top-level Directory category, keyed by the category's
 * slug (see CATEGORIES in data/seed/categories.ts). Falls back to
 * HERO_IMAGES.category for any slug not listed here.
 */
export const CATEGORY_IMAGES: Record<string, HeroImage> = {
  'eat-drink-stay': { src: pexels('2271106'), alt: 'A restaurant table set for a meal' },
  'real-estate-property': { src: pexels('28486584'), alt: 'A modern residential property' },
  'medical-services': { src: pexels('15277956'), alt: 'A medical professional at work' },
  'car-motor-dealers': { src: pexels('34298679'), alt: 'A row of cars for sale' },
  'auto-services': { src: pexels('12555015'), alt: 'A mechanic servicing a car' },
  'education-childcare': { src: pexels('6862005'), alt: 'Students in a classroom setting' },
  'home-garden': { src: pexels('38801281'), alt: 'A well-kept home and garden' },
  'building-construction': { src: pexels('37687676'), alt: 'A construction site in progress' },
  'professional-services': { src: pexels('20719271'), alt: 'A professional at work in an office' },
  'retail-shopping': { src: pexels('32550092'), alt: 'A retail shop display' },
  'lifestyle-wellness': { src: pexels('12250460'), alt: 'A relaxing lifestyle and wellness scene' },
  'malls': { src: pexels('27452443'), alt: 'The interior of a shopping mall' },
  'leisure-outdoors': { src: pexels('21655996'), alt: 'People enjoying an outdoor leisure activity' },
  'transport-logistics': { src: pexels('191842'), alt: 'A vehicle used for transport and logistics' },
  'security-emergency': { src: pexels('15177504'), alt: 'A security professional on duty' },
  'faith-community': { src: pexels('1464449'), alt: 'A community gathered together' },
  'finance': { src: pexels('15049146'), alt: 'A person reviewing financial documents' },
  'membership-clubs': { src: pexels('9207752'), alt: 'Members gathered at a club' },
}

export const MAGAZINE_SECTION_IMAGES: Record<string, HeroImage> = {
  'dear-doctor': { src: pexels('4989130'), alt: "A doctor's hands holding a stethoscope" },
  'this-n-that': { src: pexels('6210605'), alt: 'Two friends taking in a Nairobi sunset from a rooftop balcony' },
  'prayer-verse': { src: pexels('6860482'), alt: 'A hand turning the pages of a Bible' },
  'reflections': { src: pexels('8970173'), alt: 'A sunset glowing through the trees' },
  'e-books': { src: pexels('9490662'), alt: 'A stack of books on a table' },
  'home-beyond': { src: pexels('36341341'), alt: 'A safari vehicle on a dirt road through the bush' },
  'nature-trivia': { src: pexels('9491008'), alt: 'Hands linked together in a show of unity' },
  'business-notes': { src: pexels('936137'), alt: 'Reading the business section of a newspaper' },
  'business-opportunities': { src: pexels('9432945'), alt: 'A group collaborating around a laptop' },
}
