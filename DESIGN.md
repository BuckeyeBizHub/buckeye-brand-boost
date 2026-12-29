# Design: buckeyebizhub.com

The "Your name on it" redesign (David's file, 2026-12-28). White pages, near-black ink,
one red. Values live in `src/index.css`; the home, kit and wraps pages use
`src/styles/redesign.css`, scoped to `.x`.

## Palette

| Token | Hex | Use |
|---|---|---|
| paper | #FFFFFF | Page background |
| cream | #E7EAEC | Grey alternate sections (old token name, it is grey now) |
| ink | #14171A | Headlines, dark panels, footer, 3px rules |
| body | #2C3237 | Reading text |
| quiet | #565D63 | Secondary text, captions |
| line | #C9CED2 | Hairlines |
| red | #C8102E | Buttons, prices, numbers |
| blue | #2B7BB9 | The selected choice, focus rings, slider track |
| green | #0D5A4B | Cutting-mat sections only |

## Never

- Cream or beige backgrounds, serif headlines.
- Small all-caps labels above headings (`.eyebrow` is hidden on purpose).
- Dark overlays on photos, cartoon drawings.
- Grids of rounded cards. Lists and photo grids sit on 3px ink rules.

## Type

Commissioner for every page, loaded in `src/app/layout.tsx` with its FLAR and
VOLM axes. Headlines are 800 weight with `"FLAR" 100, "VOLM" 55`. Body is 400.
Archivo is only for the lettering on the product pictures (typed names).

## Shape and spacing

- Square panels and photos. Buttons and form boxes have a 4px corner. Heavy 3px ink rules between big items.
- Page width 1320px, gutters 20px on phones and 40px on desktop.
- Nothing may scroll sideways at 360, 390, 768, 1024 or 1360px.

## Imagery

- `public/photos/diy/` are staged pictures. North Fork Plumbing and East Main
  Bakery are made up. Never call them customers or finished jobs, and keep the
  footer line that says so.
- Never present a mockup or stock image as our own work unless the file name
  ends in `-real`.

- Never load a picture from a supplier's or distributor's website. Garment
  styles are a plain ruled list (name, brand and style number, colors).
- No blank banners. When a photo shows an empty banner, tent or sign, draw the
  made-up North Fork Plumbing artwork on it with `TryName` (`mesh`, `standup`
  and `standups` in `src/components/diy/name-art.ts` handle banners seen from an
  angle).

## Voice

"We", "us" and "our" everywhere. "I" only in David's story on /about, on
/business-consulting and on the sticker on his photo. Full rule in `CLAUDE.md`.
Buttons say "Get a price". The phone bar says "Call David" and "Get a price".

## Page patterns

- **Home, kits, wraps, fleet**: David's design files. Styles in
  `src/styles/redesign.css`, scoped to `.x`.
- **Product page** (`ProductPageView`): name and starting price, one big
  picture (or the "try your business name" picture), "Pick what you need" as
  ruled rows, how to put it up, on or out, choosing the right one, what to send,
  questions, and the page's own ending. The order changes by page type
  (`layout` in the page's data): `decal`, `sign`, `event`, `paper`, `mailer`,
  `wear`, `label`, `hub`, `plain`. Two types must not look like one page with the
  words swapped.
- **Industry page** (`IndustryPageView`): opens with the first three things that
  trade orders, as large photos with links. Then the jobs, the prices and the
  questions.
- Catalog order everywhere (services, pricing, footer): `CATALOG` in
  `src/content/catalog.ts`.
