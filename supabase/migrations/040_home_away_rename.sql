-- Articles are linked to journal_sections via section_id (a stable UUID), never by slug text,
-- so renaming this slug/name cannot orphan any article. Matching redirects are added in next.config.ts.
UPDATE journal_sections SET slug = 'home-away', name = 'Home & Away' WHERE slug = 'home-beyond';
