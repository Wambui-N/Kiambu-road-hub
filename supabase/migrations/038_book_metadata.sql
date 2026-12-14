-- =============================================================================
-- Kiambu Road Explorer — Migration 038
-- Structured book metadata for the Explorer Publications e-book redesign:
-- optional author/page count/format columns, shown only for product_type='ebook'.
-- =============================================================================

ALTER TABLE store_products
  ADD COLUMN author text,
  ADD COLUMN page_count integer,
  ADD COLUMN format text; -- e.g. "E-book / PDF", "PDF + EPUB"
