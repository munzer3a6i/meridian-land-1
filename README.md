# ميريديان لاند — Meridian Land

A React + Vite implementation of the Meridian Land real-estate landing page, built from the Figma design (node `23:342`).

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL. To build for production:

```bash
npm run build
npm run preview
```

## Structure

```
src/
  components/
    Header.jsx / .css      — fixed nav + logo
    Hero.jsx / .css        — headline, CTAs, backdrop
    About.jsx / .css       — "من نحن" intro paragraph
    Expertise.jsx / .css   — "خبراتنا" 5-service list
    Faq.jsx / .css         — accordion FAQ
    Partners.jsx / .css    — partner logo grid
    Cta.jsx / .css         — closing call-to-action band
    Contact.jsx / .css     — info panel + contact form
    Footer.jsx / .css
  App.jsx
  index.css                — design tokens (colors, font, spacing)
```

## Notes on assets

The Figma file's exported images (hero photograph, partner logos, FAQ chevron icon,
submit-button arrow icon, and the header logo mark) were hosted on `figma.com` asset
URLs that this environment could not fetch directly, so they've been swapped for
CSS-built stand-ins that match the same layout, sizing, and mood:

- Hero & CTA backgrounds → a dark gradient + subtle grid pattern in place of the
  building photograph.
- Partner logos → labeled placeholder tiles in the same 4×2 grid.
- Header logo → a simple monogram mark.
- FAQ / submit icons → inline SVG chevron and arrow.

To finish the site, replace these with the real files:

1. Export the assets from Figma (or drop the files here).
2. Put images in `src/assets/` and `import` them in the relevant component
   (e.g. `Hero.jsx`, `Partners.jsx`, `Header.jsx`, `Contact.jsx`).
3. Swap the CSS backdrop/placeholder classes for an `<img>`.

## Design tokens

Colors, font (IBM Plex Sans Arabic via Google Fonts), and spacing are defined once
in `src/index.css` as CSS variables — update there to restyle globally.
