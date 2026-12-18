CREATE TABLE review_comments (
  id TEXT PRIMARY KEY NOT NULL,
  page TEXT NOT NULL,
  anchor TEXT NOT NULL,
  parent_id TEXT REFERENCES review_comments(id),
  author TEXT NOT NULL CHECK (author IN ('designer', 'client')),
  body TEXT NOT NULL CHECK (length(body) BETWEEN 1 AND 2000),
  created_at TEXT NOT NULL,
  resolved_at TEXT
);

CREATE INDEX review_comments_page_created ON review_comments (page, created_at, id);
