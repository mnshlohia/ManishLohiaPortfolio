# Manish Lohia — Developer Portfolio

### 🌐 Live site: **https://mnshlohia.github.io/ManishLohiaPortfolio/**

> Deployed and live via GitHub Pages (served from the `main` branch).

A premium, developer-first portfolio website with a rich dark-mode aesthetic, a reactive
HTML5 canvas background, glassmorphism cards, smooth animations, and a print-ready résumé.
Built with **vanilla HTML, CSS & JavaScript** — no build step, no dependencies.

## Features
- 🎨 Carbon dark theme (`#0F0F11`) with a neon-green accent (`#10B981`)
- 🪟 Glassmorphism cards with blur, subtle borders, and hover glows
- 🟢 Pulsing "Status: Active" indicator
- 🖱️ Interactive canvas background: an eased radial cursor trail + ambient circles that
  repel from the cursor and drift back to their path
- 📐 Responsive: 2-column hero that folds to a centered stack on mobile; stat and project
  grids that collapse to a single column on small screens
- 🖨️ Standalone `resume.html` optimized to export as a clean 1-page PDF via `@media print`
- ♿ Respects `prefers-reduced-motion`

## Structure
```
index.html      Main portfolio page
resume.html     Print-optimized résumé
css/styles.css  Theme + layout for the portfolio
css/print.css   Résumé screen + print styles
js/canvas.js    Reactive background canvas
js/main.js      Small interactions (footer year)
```

## Run locally
Just open `index.html` in a browser, or serve it:
```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Editing content
Content placeholders are marked in the HTML with `<!-- CONTENT: ... -->` comments —
update your name, phone, LinkedIn, stats, and projects there. To use a real profile photo,
drop an image into `assets/` and replace the `.avatar-initials` span in `index.html` with:
```html
<img src="assets/profile.jpg" alt="Manish Lohia" />
```

## Deploy with GitHub Pages
This site is static, so GitHub Pages serves it directly.

1. Go to the repository on GitHub → **Settings**.
2. In the left sidebar, click **Pages**.
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Choose the branch to publish and set the folder to **/ (root)**, then click **Save**.
5. Wait ~1 minute and refresh — the live URL appears at the top of the Pages panel:
   `https://mnshlohia.github.io/ManishLohiaPortfolio/`
