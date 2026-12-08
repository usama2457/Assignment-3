# Usama Ali – UX Portfolio (UX220 Assignment 3)

A one-page portfolio built with AI help and Tailwind CSS, hosted on GitHub Pages. It builds on Assignment 1 (5-year goals) and Assignment 2 (looking back at past experiences).

## What's here

- `index.html`: the page. The nav links go to named fragments: `#work`, `#about`, `#skills`, `#contact`.
- `tailwind.config.js`: custom theme (colours, Inter font). Dark mode follows the visitor's browser setting by default; the nav toggle overrides it and remembers the choice.
- `src/input.css`: Tailwind source with the reusable component classes (buttons, chips, cards).
- `assets/css/styles.css`: compiled Tailwind output. GitHub Pages serves this, so no build step is needed to view the site.
- `assets/img/`: project illustrations.
- `docs/`: axe accessibility results and the Lab 7 vision.

## Rebuild the CSS after editing

```bash
npm install
npx tailwindcss -i src/input.css -o assets/css/styles.css --minify
```

## Accessibility

Checked with axe-core 4.14.1 (WCAG 2.1 A/AA + best practices) in both light and dark mode: 0 violations. See `docs/axe-results.png`.
