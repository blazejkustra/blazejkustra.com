CREATE TABLE views (
  slug TEXT PRIMARY KEY,
  count INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE view_visits (
  slug TEXT NOT NULL,
  visitor TEXT NOT NULL,
  seen_at INTEGER NOT NULL,
  PRIMARY KEY (slug, visitor)
);

CREATE INDEX view_visits_seen_at_idx ON view_visits (seen_at);
