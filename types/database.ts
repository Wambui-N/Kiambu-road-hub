export type ContentStatus = 'draft' | 'review' | 'published' | 'archived'
export type VerificationStatus = 'unverified' | 'pending' | 'verified' | 'rejected'
export type JobType = 'full_time' | 'part_time' | 'contract' | 'internship'
export type PriceCategory = 'groceries' | 'fuel' | 'medical' | 'dining'
export type SubmissionStatus = 'new' | 'in_review' | 'approved' | 'rejected'
export type AdminRole = 'super_admin' | 'editor' | 'data_entry' | 'support'
export type PriceRange = '$' | '$$' | '$$$' | '$$$$'
export type ModerationStatus = 'pending' | 'approved' | 'rejected'
export type MessageStatus = 'new' | 'read' | 'replied' | 'responded' | 'closed'
export type InquiryStatus = 'new' | 'contacted' | 'closed'
export type ProductType = 'merchandise' | 'ebook'
export type StoreOrderStatus = 'pending_payment' | 'paid' | 'fulfilled' | 'cancelled'
export type DonationFrequency = 'one_time' | 'weekly' | 'monthly' | 'annual'
export type DonationStatus = 'pending_payment' | 'received' | 'cancelled'

// ─── Reference tables ────────────────────────────────────────────────────────

export interface Area {
  id: string
  name: string
  slug: string
  description: string | null
  sort_order: number
}

export interface Category {
  id: string
  name: string
  slug: string
  icon: string | null
  color: string | null
  description: string | null
  cover_image_path: string | null
  sort_order: number
  status: ContentStatus
  subcategories?: Subcategory[]
  business_count?: number
}

export interface Subcategory {
  id: string
  category_id: string
  name: string
  slug: string
  icon: string | null
  description: string | null
  sort_order: number
  status: ContentStatus
  category?: Category
}

export interface Tag {
  id: string
  name: string
  slug: string
  tag_type: string | null
}

export interface JournalSection {
  id: string
  name: string
  slug: string
  tagline: string | null
  description: string | null
  sort_order: number
  status: ContentStatus
}

// ─── Directory tables ─────────────────────────────────────────────────────────

export interface Business {
  id: string
  name: string
  slug: string
  category_id: string | null
  subcategory_id: string | null
  area_id: string | null
  address_line: string | null
  road_street: string | null
  building_name: string | null
  door_number: string | null
  contact_name: string | null
  short_description: string | null
  description: string | null
  phone: string | null
  whatsapp: string | null
  email: string | null
  website: string | null
  google_maps_url: string | null
  latitude: number | null
  longitude: number | null
  opening_hours_text: string | null
  price_range: PriceRange | null
  google_rating: number | null
  google_review_count: number | null
  featured: boolean
  verified: boolean
  is_sponsor: boolean
  status: ContentStatus
  verification_status: VerificationStatus
  source_url: string | null
  source_note: string | null
  last_verified_at: string | null
  published_at: string | null
  created_at: string
  updated_at: string
  created_by: string | null
  updated_by: string | null
  mall_quick_facts: Record<string, string> | null
  // Joined fields
  category?: Category
  subcategory?: Subcategory
  area?: Area
  images?: BusinessImage[]
  hours?: BusinessHour[]
  tags?: Tag[]
  reviews?: Review[]
  mall_tenants?: MallTenant[]
}

export type MallTenantCategory = 'eat' | 'shop' | 'services' | 'entertainment'

export interface MallTenant {
  id: string
  mall_id: string
  name: string
  category: MallTenantCategory
  linked_business_id: string | null
  sort_order: number
  linked_business?: Pick<Business, 'id' | 'slug' | 'name'>
}

export interface BusinessImage {
  id: string
  business_id: string
  image_path: string
  alt_text: string | null
  caption: string | null
  is_cover: boolean
  sort_order: number
}

export interface BusinessHour {
  id: string
  business_id: string
  day_of_week: number  // 0=Sunday, 6=Saturday
  opens_at: string | null  // HH:MM
  closes_at: string | null
  is_closed: boolean
}

export interface BusinessTag {
  business_id: string
  tag_id: string
}

// ─── Editorial tables ─────────────────────────────────────────────────────────

export interface Article {
  id: string
  section_id: string | null
  title: string
  slug: string
  excerpt: string | null
  body_json: Record<string, unknown> | null
  cover_image_path: string | null
  author_name: string | null
  read_time_minutes: number | null
  featured: boolean
  status: ContentStatus
  published_at: string | null
  seo_title: string | null
  seo_description: string | null
  created_at: string
  updated_at: string
  created_by: string | null
  updated_by: string | null
  // Joined
  section?: JournalSection
  tags?: Tag[]
  comments?: ArticleComment[]
}

export interface ArticleComment {
  id: string
  article_id: string
  commenter_name: string
  comment: string
  status: ModerationStatus
  created_at: string
}

// ─── Community / moderation tables ───────────────────────────────────────────

export interface Review {
  id: string
  business_id: string
  reviewer_name: string
  rating: number
  comment: string | null
  status: ModerationStatus
  helpful_count: number
  aspect_ratings: Record<string, number> | null
  created_at: string
}

export interface AdSlot {
  id: string
  page: string
  tier: 'primary' | 'secondary' | 'tertiary'
  position: number
  advertiser_id: string | null
  ad_title: string | null
  ad_image_path: string | null
  ad_link_url: string | null
  active: boolean
  starts_at: string | null
  ends_at: string | null
  created_at: string
  advertiser?: Business
}

export interface AdInquiry {
  id: string
  business_name: string
  contact_person: string
  phone: string
  email: string
  message: string | null
  status: 'new' | 'read' | 'replied' | 'closed'
  created_at: string
}

export interface Feedback {
  id: string
  name: string | null
  email: string | null
  message: string
  status: 'new' | 'read' | 'noted'
  created_at: string
}

export interface TalentInquiry {
  id: string
  company_name: string
  role_needed: string
  description: string | null
  contact_name: string
  phone: string
  email: string
  status: 'new' | 'read' | 'replied' | 'closed'
  created_at: string
}

export interface PriceSubmission {
  id: string
  store_name: string
  item_name: string
  price: number
  unit: string | null
  category: string | null
  observed_at: string
  submitted_by_email: string | null
  status: ModerationStatus
  created_at: string
}

// ─── Utility tables ───────────────────────────────────────────────────────────

export interface JobListing {
  id: string
  title: string
  company: string | null
  area_id: string | null
  location_text: string | null
  job_type: JobType | null
  description: string | null
  salary_text: string | null
  deadline: string | null
  contact_email: string | null
  contact_phone: string | null
  status: ContentStatus
  published_at: string | null
  created_at: string
  area?: Area
}

export interface PriceItem {
  id: string
  name: string
  slug: string
  category: PriceCategory | null
  unit: string | null
  status: ContentStatus
  entries?: PriceEntry[]
}

export interface PriceEntry {
  id: string
  price_item_id: string
  business_id: string | null
  store_name_snapshot: string
  amount: number
  currency: string
  observed_at: string
  source_note: string | null
  status: ContentStatus
  business?: Business
}

export interface NewsletterSubscriber {
  id: string
  email: string
  status: 'active' | 'unsubscribed'
  subscribed_at: string
}

export interface BusinessSubmission {
  id: string
  business_name: string
  category_name: string | null
  subcategory_name: string | null
  location_text: string | null
  phone: string | null
  whatsapp: string | null
  email: string | null
  website: string | null
  description: string | null
  opening_hours_text: string | null
  price_range: string | null
  source_note: string | null
  status: SubmissionStatus
  submitted_at: string
  reviewed_at: string | null
  reviewed_by: string | null
}

export interface TravelInquiry {
  id: string
  name: string
  email: string
  phone: string | null
  travel_type: string | null
  travel_dates: string | null
  people_count: number | null
  budget_range: string | null
  message: string | null
  status: MessageStatus
  created_at: string
}

export interface ContactMessage {
  id: string
  name: string
  email: string
  phone: string | null
  subject: string | null
  message: string
  status: MessageStatus
  created_at: string
}

// ─── Explorer Magazine functional sections ───────────────────────────────────

export interface AgencyService {
  id: string
  name: string
  slug: string
  description: string | null
  price_note: string | null
  image_path: string | null
  status: ContentStatus
  sort_order: number
  created_at: string
  updated_at: string
}

export interface AgencyServiceInquiry {
  id: string
  service_id: string | null
  name: string
  email: string
  phone: string
  message: string | null
  status: InquiryStatus
  created_at: string
  service?: Pick<AgencyService, 'id' | 'name' | 'slug'>
}

export interface RetreatPackage {
  id: string
  name: string
  slug: string
  description: string | null
  price: number | null
  currency: string
  duration_note: string | null
  image_path: string | null
  status: ContentStatus
  sort_order: number
  created_at: string
  updated_at: string
}

export interface RetreatInquiry {
  id: string
  package_id: string | null
  name: string
  email: string
  phone: string
  preferred_dates: string | null
  people_count: number | null
  message: string | null
  status: InquiryStatus
  created_at: string
  package?: Pick<RetreatPackage, 'id' | 'name' | 'slug'>
}

export interface HotelListing {
  id: string
  name: string
  slug: string
  description: string | null
  rate_note: string | null
  location_note: string | null
  status: ContentStatus
  sort_order: number
  created_at: string
  updated_at: string
}

export interface HotelListingImage {
  id: string
  hotel_listing_id: string
  image_path: string
  alt_text: string | null
  sort_order: number
  created_at: string
}

export interface HotelReservationInquiry {
  id: string
  hotel_listing_id: string | null
  name: string
  email: string
  phone: string
  check_in: string | null
  check_out: string | null
  guests_count: number | null
  message: string | null
  status: InquiryStatus
  created_at: string
  hotel?: Pick<HotelListing, 'id' | 'name' | 'slug'>
}

export interface CommunityProgramme {
  id: string
  name: string
  slug: string
  tagline: string | null
  description: string | null
  body_content: string | null
  donate_project_label: string | null
  schedule_note: string | null
  image_path: string | null
  status: ContentStatus
  sort_order: number
  created_at: string
  updated_at: string
}

export interface ProgrammeSignup {
  id: string
  programme_id: string | null
  name: string
  email: string
  phone: string
  message: string | null
  status: InquiryStatus
  created_at: string
  programme?: Pick<CommunityProgramme, 'id' | 'name' | 'slug'>
}

export interface StoreProduct {
  id: string
  product_type: ProductType
  name: string
  slug: string
  description: string | null
  price: number
  currency: string
  image_path: string | null
  digital_file_path: string | null
  coming_soon: boolean
  author: string | null
  page_count: number | null
  format: string | null
  status: ContentStatus
  sort_order: number
  created_at: string
  updated_at: string
}

export interface StoreOrderItem {
  product_id: string
  name: string
  price: number
  quantity: number
  product_type: ProductType
}

export interface StoreOrder {
  id: string
  customer_name: string
  email: string
  phone: string
  delivery_address: string | null
  items: StoreOrderItem[]
  total_amount: number
  currency: string
  status: StoreOrderStatus
  admin_notes: string | null
  payment_reference: string | null
  paid_at: string | null
  created_at: string
}

export interface PeopleProfile {
  id: string
  name: string
  slug: string
  role_connection: string | null
  photo_path: string | null
  story: string | null
  featured_month: string | null
  status: ContentStatus
  sort_order: number
  created_at: string
  updated_at: string
}

export interface PeopleStorySubmission {
  id: string
  name: string
  email: string
  phone: string | null
  message: string | null
  status: InquiryStatus
  created_at: string
}

export interface KiambuEvent {
  id: string
  name: string
  slug: string
  tagline: string | null
  description: string | null
  body_content: string | null
  venue_note: string | null
  date_note: string | null
  image_path: string | null
  status: ContentStatus
  sort_order: number
  created_at: string
  updated_at: string
}

export interface EventInquiry {
  id: string
  event_id: string | null
  name: string
  email: string
  phone: string
  message: string | null
  status: InquiryStatus
  created_at: string
  event?: Pick<KiambuEvent, 'id' | 'name' | 'slug'>
}

export interface PartnerInquiry {
  id: string
  name: string
  email: string
  phone: string | null
  message: string | null
  status: InquiryStatus
  created_at: string
}

export interface DonationPledge {
  id: string
  donor_name: string
  email: string
  phone: string | null
  amount: number
  currency: string
  frequency: DonationFrequency
  project: string | null
  additional_instructions: string | null
  status: DonationStatus
  payment_reference: string | null
  paid_at: string | null
  created_at: string
}

// ─── Admin / platform ─────────────────────────────────────────────────────────

export interface Profile {
  id: string
  full_name: string | null
  avatar_path: string | null
  phone_number: string | null
  created_at: string
  updated_at: string
}

export interface AdminRoleRecord {
  user_id: string
  role: AdminRole
}

// ─── Ask Kiambu Road (community forum) ────────────────────────────────────────

export type ForumPostType = 'question' | 'tip'
export type ForumStatus = 'published' | 'hidden'

export interface ForumPost {
  id: string
  author_id: string
  author_name: string
  post_type: ForumPostType
  title: string
  body: string
  status: ForumStatus
  reply_count: number
  upvote_count: number
  created_at: string
  updated_at: string
}

export interface ForumReply {
  id: string
  post_id: string
  author_id: string
  author_name: string
  body: string
  status: ForumStatus
  upvote_count: number
  created_at: string
}

export interface AuditLog {
  id: string
  actor_user_id: string | null
  action: string
  entity_type: string
  entity_id: string | null
  summary: string | null
  created_at: string
}

// ─── Analytics ───────────────────────────────────────────────────────────────

export interface OutboundClick {
  id: string
  business_id: string | null
  ad_slot_id: string | null
  destination_url: string
  link_type: 'website' | 'whatsapp' | 'phone' | 'email' | 'maps' | 'ad'
  surface: string
  page_path: string | null
  category_slug: string | null
  business_slug: string | null
  utm_source: string | null
  utm_medium: string | null
  utm_campaign: string | null
  utm_content: string | null
  referrer: string | null
  user_agent: string | null
  ip_hash: string | null
  created_at: string
}

// ─── Query helpers ────────────────────────────────────────────────────────────

export interface BusinessFilters {
  category?: string
  subcategory?: string
  area?: string
  search?: string
  price_range?: PriceRange[]
  min_rating?: number
  featured?: boolean
  verified?: boolean
  status?: ContentStatus
  page?: number
  per_page?: number
}

export interface PaginatedResult<T> {
  data: T[]
  total: number
  page: number
  per_page: number
  has_more: boolean
}
