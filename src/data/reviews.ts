/**
 * Google Business Profile reviews shown on the homepage, kept by hand.
 *
 * Copy each review exactly as it appears on the Google profile
 * (https://g.page/r/Cd-w7FtupZ2REBM): reviewer name as Google shows it,
 * star rating, full text, and the month/year posted. Never write, edit or
 * paraphrase a review. Update `rating` and `count` to match the profile.
 *
 * With an empty list the homepage shows only the "Read all on Google" and
 * "Leave a review" links.
 */

export interface Review {
  author: string;
  /** Link to the reviewer's Google profile, if you want the name clickable. */
  authorUrl?: string;
  rating: number;
  text: string;
  /** When it was posted, e.g. "Nov 2026". */
  when: string;
}

export interface ReviewData {
  /** Average star rating on the Google profile, e.g. 5.0. */
  rating: number | null;
  /** Total number of Google reviews. */
  count: number | null;
  reviews: Review[];
}

export const reviewData: ReviewData = {
  rating: null,
  count: null,
  reviews: [
    // { author: 'First L.', rating: 5, text: '...', when: 'Nov 2026' },
  ],
};
