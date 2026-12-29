import type { D1Database } from "@cloudflare/workers-types";

// A visitor moves a page's counter at most once per window. The endpoint is
// public and its valid slugs are readable from the repo, so without it anyone
// with a for-loop decides what the numbers say.
const WINDOW_SECONDS = 24 * 60 * 60;

/**
 * An opaque id for one visitor. The address itself is never stored, and the
 * secret salt keeps a leaked table from being reversed by hashing the address
 * space.
 */
export async function visitorId(address: string, salt: string) {
  if (!salt) throw new Error("VIEWS_SALT is not set");
  const bytes = new TextEncoder().encode(`${salt}:${address}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest).slice(0, 16))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export async function getViews(db: D1Database, slug: string) {
  const views = await db
    .prepare("SELECT count FROM views WHERE slug = ?")
    .bind(slug)
    .first<number>("count");
  return views ?? 0;
}

async function claimVisit(db: D1Database, slug: string, visitor: string) {
  const claimed = await db
    .prepare(
      `INSERT INTO view_visits (slug, visitor, seen_at)
       VALUES (?, ?, unixepoch())
       ON CONFLICT (slug, visitor) DO UPDATE SET seen_at = unixepoch()
         WHERE view_visits.seen_at < unixepoch() - ?
       RETURNING 1`,
    )
    .bind(slug, visitor, WINDOW_SECONDS)
    .first();
  return claimed !== null;
}

async function deleteExpiredVisits(db: D1Database) {
  await db
    .prepare("DELETE FROM view_visits WHERE seen_at < unixepoch() - ?")
    .bind(WINDOW_SECONDS)
    .run();
}

export async function incrementViews(
  db: D1Database,
  slug: string,
  visitor: string,
) {
  if (!(await claimVisit(db, slug, visitor))) return getViews(db, slug);

  const views = await db
    .prepare(
      `INSERT INTO views (slug, count) VALUES (?, 1)
       ON CONFLICT (slug) DO UPDATE SET count = views.count + 1
       RETURNING count`,
    )
    .bind(slug)
    .first<number>("count");

  if (Math.random() < 0.01) await deleteExpiredVisits(db).catch(() => {});

  return views ?? 0;
}
