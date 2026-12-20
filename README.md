# Donat Ivliev, personal site

The personal site of **Donat Ivliev**, a Management and Information Technology student at the University of Toronto who worked on AI agents and project delivery at RBC in fall 2026.

**Live site:** https://donativliev.github.io

## Design

A one-page site in a consulting, report-style register: a white page with navy text (black with light text when the device is in dark mode), oversized serif headlines (Source Serif 4) and plain sans text (Archivo).

- The hero carries a career map: three lines of work drawn on 45 and 90 degree angles, meeting at one interchange, Business & Technology.
  - Navy: RBC. Gold: University of Toronto. Teal: leadership and professional development.
  - Pointing at a station shows its outcome on the map; selecting it scrolls to the full entry.
  - The map tilts toward the pointer and tips back as the page scrolls, with the dot grid and the lines' shadow on deeper layers for parallax.
- Experience sets out each line in full, one station per entry, along a rail in the line's colour that fills as you read.
- All motion respects `prefers-reduced-motion`.

## Content

Everything on the page comes from `src/data/site.ts`. Edit the text there.

The public page lists LinkedIn as the only contact. Keep email addresses and phone numbers out of the site and out of `public/resume.pdf`.

## Tech stack

- React 18, Vite and TypeScript
- Tailwind CSS
- Framer Motion
- React Router (old addresses such as `/work` and `/contact` redirect to the matching section)
- Deployed on GitHub Pages

## Development

```bash
npm install --legacy-peer-deps
npm run dev      # local dev server
npm run build    # production build
npm run preview  # preview the production build
```

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to GitHub Pages.

## Structure

```
src/
  components/site/   Nav, Hero, NetworkMap (the career map), ExperienceSection,
                     AboutSection, ContactSection
  data/site.ts       All content: lines, stations, map positions, about
  pages/             Index (the one page) and NotFound
  index.css          Palette, type and shared styles
public/
  resume.pdf         Public resume (no email or phone)
  og-image.jpg       Link preview image
  404.html           Redirect that makes client-side routes work on GitHub Pages
```
