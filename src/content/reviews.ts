// Buckeye Biz Hub's Google rating, copied from the Google Business Profile.
// The site shows the stars and never a review count (David, Dec 29, 2026).
// Check the rating once a month. If it drops below 5.0, change it here and the
// badge says the real number by itself. Never round up.
const PLACE = "ChIJ3cusJKvwdaIR8wJJXveOpk0";

export const GOOGLE_RATING = {
  rating: 5.0,
  /** When the rating was last checked against Google. */
  checked: "2026-12-29",
  /** The Google Business Profile, where anyone can read the reviews. */
  url: `https://www.google.com/maps/place/?q=place_id:${PLACE}`,
};

/** Opens Google's own "write a review" box. /review forwards here (next.config.ts). */
export const WRITE_REVIEW_URL = `https://search.google.com/local/writereview?placeid=${PLACE}`;
