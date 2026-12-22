# Quickstart: Pahari Natural Shilajeet Landing Page

**Feature**: 001-shilajeet-landing-page | **Date**: 2026-12-21

## What you get

A static single-page store at the repository root: `index.html` + `style.css` +
`script.js` + `assets/`. No backend, no build step — it runs by opening the file
or on GitHub Pages.

## Run locally

1. Open `index.html` directly in a browser, **or** serve the folder:
   ```powershell
   python -m http.server 8080     # then visit http://localhost:8080
   ```
2. Internet connection required (Tailwind, FontAwesome, Google Fonts CDNs).

## Configure before going live (single point: `script.js → CONFIG`)

| What | Where | Default (A-001/A-002/A-003) |
|------|-------|------------------------------|
| WhatsApp number | `CONFIG.whatsapp.number` | `923001234567` (placeholder) |
| Packages & prices | `CONFIG.packages` | 10g/20g/50g starter set — confirm with brand |
| Lab report image | `assets/lab-report.webp` | placeholder must stay visibly labeled until brand COA arrives |
| **Mirror** | static `data-wa` hrefs in `index.html` | must match `CONFIG` (research D3) — run the href check below |

**Href consistency check** (after editing the number): search `index.html` for
`wa.me/` and confirm every occurrence equals `CONFIG.whatsapp.number`.

## Deploy to GitHub Pages

1. Push the repository to GitHub.
2. Settings → Pages → Source: `main` / root (`/`).
3. Add an empty `.nojekyll` file (prevents Jekyll processing).
4. Visit `https://<user>.github.io/<repo>/`.

## Verify (constitution Quality Gates)

- [ ] 320 / 375 / 768 / 1024 / 1440 px — no horizontal scroll
- [ ] Lighthouse mobile: perf ≥ 90, a11y ≥ 95, best-practices ≥ 90
- [ ] Every CTA opens WhatsApp with correct pre-filled message (T1–T3)
- [ ] Keyboard-only run through all CTAs; visible focus
- [ ] Chrome, Firefox, Safari, Edge + iOS Safari — no console errors
- [ ] Emulate `prefers-reduced-motion: reduce` — animation off, ordering intact

## Troubleshooting

- **WhatsApp doesn't open**: fallback shows the number + copy button — verify
  `CONFIG.whatsapp.number` digits.
- **Styles look unstyled for a moment**: Tailwind Play CDN compiles in-browser;
  expected on first paint on slow connections.
- **Lab modal image missing**: placeholder caption remains; replace
  `assets/lab-report.webp` with the real COA.
