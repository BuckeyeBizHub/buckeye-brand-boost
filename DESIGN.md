# Design: buckeyebizhub.com

The Archivo redesign (David's file, 2026-12-28). White pages, near-black ink,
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

## Type

Archivo, loaded once in `src/app/layout.tsx` with its width axis. Headlines
are 800 weight, 116% wide, tight tracking. Body is 400, 100% wide.

## Shape and spacing

- Square corners (4px). Heavy 3px ink rules between big items.
- Page width 1320px, gutters 20px on phones and 40px on desktop.
- Nothing may scroll sideways at 360, 390 or 430px.

## Imagery

- `public/photos/diy/` are staged pictures. North Fork Plumbing and East Main
  Bakery are made up. Never call them customers or finished jobs, and keep the
  footer line that says so.
- Never present a mockup or stock image as our own work unless the file name
  ends in `-real`.
