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
