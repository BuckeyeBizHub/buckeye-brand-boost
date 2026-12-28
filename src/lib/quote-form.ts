/**
 * Which quote form a page shows. Read when the site is built, on the server.
 *
 * Preview links and local builds show the new form. The live site keeps the
 * Fillout form until David has tested the new one himself. To switch the live
 * site over, set NEW_QUOTE_FORM to "on" in Vercel and redeploy.
 */
export const NEW_QUOTE_FORM = process.env.VERCEL_ENV !== "production" || process.env.NEW_QUOTE_FORM === "on";
