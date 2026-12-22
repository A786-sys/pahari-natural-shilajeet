# PAHARI NATURAL SHILAJEET Development Guidelines

Auto-generated from all feature plans. Last updated: 2026-12-21

## Active Technologies

- HTML5, CSS3, JavaScript ES2020+ (no build step, no transpile) + Tailwind CSS via Play CDN (v3), FontAwesome 6 via cdnjs, (001-shilajeet-landing-page)

## Project Structure

```text
index.html          # Semantic single page: nav, hero, benefits, purity/lab,
                    # packages, how-to-use, FAQ, COD form, footer
style.css           # Design tokens, reduced-motion, accordion/modal transitions
script.js           # CONFIG (WhatsApp number/packages/messages), menu, accordion,
                    # modal, package pre-select, COD form validation + wa.me launch
assets/             # Product/lab images (compressed, lazy-loaded)
.nojekyll           # Disable Jekyll on GitHub Pages
specs/001-shilajeet-landing-page/   # spec, plan, tasks, research, contracts
```

## Commands

```powershell
# Local preview (any static server; no build step)
python -m http.server 8080        # then open http://localhost:8080
# or simply open index.html directly in a browser

# Quality gates (manual — see specs/001-shilajeet-landing-page/quickstart.md)
# Lighthouse mobile: perf >= 90, a11y >= 95; viewport matrix 320-1440px
```

## Code Style

HTML5, CSS3, JavaScript ES2020+ (no build step, no transpile): Follow standard conventions

## Recent Changes

- 001-shilajeet-landing-page: Added HTML5, CSS3, JavaScript ES2020+ (no build step, no transpile) + Tailwind CSS via Play CDN (v3), FontAwesome 6 via cdnjs,

<!-- MANUAL ADDITIONS START -->
<!-- MANUAL ADDITIONS END -->
