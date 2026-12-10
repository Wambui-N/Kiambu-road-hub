-- =============================================================================
-- Kiambu Road Explorer — Migration 037
-- Editorial hotel listings on the Travel page: multi-photo listings with an
-- admin-manageable gallery, plus a reservation-inquiry form (no real
-- availability/payment booking — same "fill a form, admin follows up" pattern
-- already used by retreat_packages/events/agency_services).
-- =============================================================================

CREATE TABLE hotel_listings (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  slug          text not null unique,
  description   text,
  rate_note     text,
  location_note text,
  status        content_status not null default 'draft',
  sort_order    integer not null default 0,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

CREATE TABLE hotel_listing_images (
  id                uuid primary key default gen_random_uuid(),
  hotel_listing_id  uuid not null references hotel_listings(id) on delete cascade,
  image_path        text not null,
  alt_text          text,
  sort_order        integer not null default 0,
  created_at        timestamptz not null default now()
);

CREATE TABLE hotel_reservation_inquiries (
  id               uuid primary key default gen_random_uuid(),
  hotel_listing_id uuid references hotel_listings(id) on delete set null,
  name             text not null,
  email            text not null,
  phone            text not null,
  check_in         text,
  check_out        text,
  guests_count     integer,
  message          text,
  status           text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  created_at       timestamptz not null default now()
);

CREATE INDEX idx_hotel_listings_status ON hotel_listings(status, sort_order);
CREATE INDEX idx_hotel_listing_images_hotel ON hotel_listing_images(hotel_listing_id, sort_order);
CREATE INDEX idx_hotel_reservation_inquiries_created ON hotel_reservation_inquiries(created_at desc);

ALTER TABLE hotel_listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE hotel_listing_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE hotel_reservation_inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read hotel_listings" ON hotel_listings FOR SELECT USING (status = 'published');
CREATE POLICY "Admin all hotel_listings" ON hotel_listings FOR ALL USING (is_admin());

CREATE POLICY "Public read hotel_listing_images" ON hotel_listing_images FOR SELECT USING (
  EXISTS (SELECT 1 FROM hotel_listings h WHERE h.id = hotel_listing_id AND h.status = 'published')
);
CREATE POLICY "Admin all hotel_listing_images" ON hotel_listing_images FOR ALL USING (is_admin());

CREATE POLICY "Public submit hotel_reservation_inquiries" ON hotel_reservation_inquiries FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin all hotel_reservation_inquiries" ON hotel_reservation_inquiries FOR ALL USING (is_admin());
