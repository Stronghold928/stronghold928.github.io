/**
 * Google Business Profile reviews, fetched once at build time from the
 * Places API (New). The site is static, so the key never reaches the browser;
 * the deploy workflow rebuilds daily to pick up new reviews.
 *
 * Env (GitHub Actions secrets, or a local .env):
 *   GOOGLE_PLACES_API_KEY  required. Places API (New) enabled on the key.
 *   GOOGLE_PLACE_ID        optional. If unset, the place is found by text search.
 *
 * Google returns at most 5 reviews. With no key, or on any API error, the
 * homepage falls back to a plain link to the Google profile. Never hand-write
 * reviews into this file.
 */

export interface Review {
  author: string;
  authorUrl?: string;
  rating: number;
  text: string;
  /** "2 months ago" style, as Google shows it. */
  when: string;
}

export interface ReviewData {
  rating: number | null;
  count: number | null;
  reviews: Review[];
}

const API = 'https://places.googleapis.com/v1';
const SEARCH_QUERY = 'Stronghold Construction, 1155 W Kaibab Lane, Flagstaff, AZ 86001';
const EMPTY: ReviewData = { rating: null, count: null, reviews: [] };

function env(name: string): string | undefined {
  return (import.meta.env[name] as string | undefined) || process.env[name] || undefined;
}

async function findPlaceId(key: string): Promise<string | undefined> {
  const res = await fetch(`${API}/places:searchText`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': key,
      'X-Goog-FieldMask': 'places.id,places.displayName',
    },
    body: JSON.stringify({ textQuery: SEARCH_QUERY }),
  });
  if (!res.ok) throw new Error(`searchText ${res.status}: ${await res.text()}`);
  const data = await res.json();
  return data.places?.[0]?.id;
}

let cached: Promise<ReviewData> | undefined;

export function getReviews(): Promise<ReviewData> {
  cached ??= load();
  return cached;
}

async function load(): Promise<ReviewData> {
  const key = env('GOOGLE_PLACES_API_KEY');
  if (!key) {
    console.warn('[reviews] GOOGLE_PLACES_API_KEY not set; showing Google link only.');
    return EMPTY;
  }
  try {
    const placeId = env('GOOGLE_PLACE_ID') ?? (await findPlaceId(key));
    if (!placeId) throw new Error('place not found');
    const res = await fetch(`${API}/places/${placeId}`, {
      headers: {
        'X-Goog-Api-Key': key,
        'X-Goog-FieldMask': 'rating,userRatingCount,reviews',
      },
    });
    if (!res.ok) throw new Error(`place details ${res.status}: ${await res.text()}`);
    const data = await res.json();
    const reviews: Review[] = (data.reviews ?? [])
      .map((r: any) => ({
        author: r.authorAttribution?.displayName ?? 'Google user',
        authorUrl: r.authorAttribution?.uri,
        rating: r.rating ?? 0,
        text: (r.originalText?.text ?? r.text?.text ?? '').trim(),
        when: r.relativePublishTimeDescription ?? '',
      }))
      .filter((r: Review) => r.text.length > 0);
    return { rating: data.rating ?? null, count: data.userRatingCount ?? null, reviews };
  } catch (err) {
    console.warn(`[reviews] fetch failed, showing Google link only: ${(err as Error).message}`);
    return EMPTY;
  }
}
