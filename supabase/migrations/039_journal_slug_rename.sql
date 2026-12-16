-- =============================================================================
-- Kiambu Road Explorer — Migration 039
-- Align journal_sections.slug with the current display name. Articles are
-- linked by section_id (a stable uuid), never by slug text, so this cannot
-- orphan any article — it only needs the slug column updated here plus every
-- hardcoded reference to the old slug string in app code (see the matching
-- next.config.ts redirects added alongside this migration for old URLs).
-- =============================================================================

UPDATE journal_sections SET slug = 'lifestyle-blog'          WHERE slug = 'this-n-that';
UPDATE journal_sections SET slug = 'explorer-publications'   WHERE slug = 'e-books';
UPDATE journal_sections SET slug = 'sponsored-features'      WHERE slug = 'nature-trivia';
UPDATE journal_sections SET slug = 'business-agency'         WHERE slug = 'business-notes';
UPDATE journal_sections SET slug = 'community-projects'      WHERE slug = 'business-opportunities';
UPDATE journal_sections SET slug = 'news'                    WHERE slug = 'newswatch';
