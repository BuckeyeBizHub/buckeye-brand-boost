# buckeyebizhub.com: standing rules

The Buckeye Biz Hub website. Same stack and the same build rules as
referralens.com: Next.js 16 (App Router) + Tailwind + shadcn/ui, hosted on
Vercel (team "Buckeye Biz Hub"), deployed by merging to `main`. Read
`README.md` for where things are and `progress.md` for where we left off.

## Gates (David's words, never implied)

- **Merging to `main` publishes the site.** Nothing visible goes live unless
  David types PUBLISH. Work on a branch, open a draft PR, and stop there.
  The one exception is the weekly auto blogger, which follows
  `docs/auto-blogger.md` and merges only green posts.
- Never push straight to `main`. Never merge anything that is not green.
- Never touch DNS, Vercel domains or GoDaddy. Never change secrets or paste
  tokens anywhere. Environment variable names only; values live in Vercel.
- Never send email or text, place an order, or spend money (ads, paid APIs,
  renders) from this repo.
- Lovable must never republish from this repo.

## Build rules (carried over from ReferraLens)

- One feature per branch and per PR.
- Before writing code against a library (Next.js, React, Tailwind, shadcn,
  framer-motion, zod), check current docs with Context7 (`resolve-library-id`
  then `get-library-docs`). The repo pins Next 16.2.9 and React 19; training
  memory is often a version behind. If Context7 isn't connected in the
  session, say so and check the official docs instead.
- `npm run build` (the strict build Vercel runs) and `npm test` must pass
  before you push. Dev mode is forgiving; the build is not.
- Every job ends with a receipt: files changed, how it was tested, the PR
  link and base (must be `main`), and what still needs David.
- No source, no number. Never invent prices, turnaround times, review counts,
  customer names, results or statistics. Prices come only from
  `src/content/prices.ts` (approved by David). Photos are described as what
  they show, never as a past job unless David says which job it was. Never use
  a photo that shows another company's name or work, except real jobs David
  handled: those go in `public/photos/jobs` and a page's `jobs`, once the
  customer is OK with it. Blur plates, tags and USDOT numbers, and drop the GPS data.
- **Wraps are price only. No wrap prices on the site. No bids, no negotiating,
  no arranging installers.** Someone can send photos and get a price. A wrap
  shop does the work and the customer sets the dates with them. DIY decals
  lead; installing truck door and shop door decals around Columbus is the
  second option. `node scripts/check-site-copy.mjs` prints WAIT for answers
  David still owes. Never publish while one is open.
- Pages are data: product and industry pages live in `src/content/` and
  render through `src/app/[slug]`. Add a page there, not as a new route.
  New static pages also go in `src/lib/site-routes.ts` for the sitemap.
- Internal links are relative (`/vehicle-wraps`). Old URLs 301 in
  `next.config.ts`; link the final URL.

## Look

Follow `DESIGN.md`. Use the Impeccable skill (`.claude/skills/impeccable`)
for any UI work, in refinement mode: keep the incumbent look, palette and
fonts. Do not redesign unless David asks. Impeccable's launcher binary and
edit hooks were left out on purpose; when its setup step says the launcher
is unavailable, read `PRODUCT.md` and `DESIGN.md` directly and carry on.

## Copy

**Say "we".** The business is "we", "us" and "our" on every page, button,
form message, title, description, picture description and blog post. No "I",
"me" or "my". On /about and /business-consulting David is "David" and "he", and
the business is "we" or "our team". The sticker on his photo says "Our name's on
it too." The privacy policy and SMS terms keep their own wording. The phone bar
keeps "Call David". Word questions without "my": "Do you design business cards?" `scripts/check-site-copy.mjs` and `scripts/check-blog-post.mjs`
fail on the rest. Never write "you deal with one person". Say "One team from the
proof to the delivery." Don't name anyone but David, invent staff or a
headcount, or say we own presses or do all the printing ourselves.

Fixed wording, word for word:
- "If it doesn't match the proof you approved, we redo it free."
- "Mess one up putting it on? We cut that one decal again free, once per kit."
  One decal, not the set.
- "Layout and setup are free on your first order. Logo design is priced
  separately."
- Buttons say "Get a price".

Words and claims (David, Dec 29, 2026):
- Say "transfer tape", never "clear tape".
- Photos show paper transfer tape, never clear film. A decal stays the same size through every step.
- Don't use "DIY" in titles, menus or headings.
- The main menu is `src/content/menu.ts`: Decals, Signs, Printing, Shirts, then Prices and About. The product links come from `catalog.ts`, so add a new page there and it shows up in the menu. Keep it to one row on a 320 px phone.
- We ship anywhere in the US and install around metro Columbus only (David,
  Dec 29, 2026). The two lines live in `src/content/area.ts`. Write headings
  and copy for a buyer in any state. Columbus goes in a title only where people
  search for it that way or we already rank for it, and in install copy.
- No city pages. Google treats near-copies aimed at towns as doorway pages, and
  the suburbs have almost no searches. Build pages for products people look up.
- Never name Delaware, Newark, Mount Vernon or
  anywhere farther out as an install area.
- Wallpaper is the exception on hanging: in Central Ohio we bring in a local wallpaper
  hanger. Anywhere else we design it, get it printed and ship it, and tell people to hire
  someone who specializes in wallpaper (David, Dec 29, 2026). It's commercial wallcovering
  hung with paste, never peel and stick.
- "We check every proof", never "David checks every proof".
- Installed truck doors (from $249) include the logo, same as the kits.
- No number of years for how long decals last until David names the film the
  kits use and we have its maker's data sheet.
- Show the Google stars, never a review count. The rating lives in
  `src/content/reviews.ts`; check it once a month and never round up.

Print times (David, Dec 29, 2026): "3 to 10 days, depending on the design and
the card stock. We'll give you the date when you order." Always ask people in a
time crunch to say so up front. This is for printing only, not signs or shirts.

The apparel distributor's garment photos are OK to use (David, Dec 29, 2026).
Keep our own copies in `public/`, never load them from the distributor's site,
and never name the distributor.

Public copy follows David's writing rules: sound like David, short
sentences, active voice, you/your, real numbers or none, no em dashes, no
"not just X but Y", no fake warmth. The banned list is
`scripts/house-style.mjs`. Run the Humanizer skill as the last pass on any
public copy. Confidentiality: no client internal numbers or patient data,
and don't name client staff in anything that may be forwarded.

## Which skill for which job

| Job | Skill |
|---|---|
| Any UI, layout or styling change | `impeccable` |
| Flowcharts and process maps for the site (e.g. how ordering works) | `diagram-design`, then port the SVG into a React component |
| Local SEO and service pages | `programmatic-seo` + `copywriting`, with `seo-human-writer` for the prose |
| Lead forms and calls to action | `cro` |
| Final pass on any public copy, blog posts included | `humanizer` |
| Before launching anything that collects customer data | `security-audit` (guidance mode; full audit only when David asks) |

Third-party skills were read before install; sources and what was removed
are in `.claude/skills/THIRD_PARTY.md`.

## Session habits

- Pick model and effort at the start. Don't add connectors or plugins
  mid-task. Compact only between tasks.
- End each session with: what changed, the proof, what's uncertain, one
  thing to check. Update `progress.md` before you stop.
- If David corrects the same mistake twice, add it here as a rule.
