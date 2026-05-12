# Saroar Jahan Sojib — Personal Portfolio

A fast, modern, fully-responsive portfolio site for a senior software engineer.
Built with **vanilla HTML, CSS, and JavaScript** — no build step, no framework
overhead, and deployable anywhere static hosting is supported.

**Live Site:** _(add your deployed URL here)_

---

## Highlights

- **Dark + Light theme** with smooth toggle and `localStorage` persistence
- **Single-page design** with smooth scroll, active-section nav highlighting, and reveal-on-scroll animations
- **Interactive Experience section** with tabbed work history
- **Animated stats counters** that count up when scrolled into view
- **Floating code window** in the hero with syntax-highlighted Python snippet
- **Fully responsive** — mobile, tablet, and desktop layouts
- **WebP-optimized images** for fast loading (~93% smaller than PNG)
- **SEO-ready** with Open Graph and Twitter Card meta tags
- **Accessible** — semantic HTML, ARIA labels, keyboard navigation, reduced-motion support
- **Zero dependencies** — no npm install, no build pipeline

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 (semantic, accessible) |
| Styles | CSS3 (custom properties, grid, flexbox, `color-mix()`, `backdrop-filter`) |
| Behavior | Vanilla JavaScript (ES6+, IntersectionObserver, requestAnimationFrame) |
| Fonts | Inter (body) + JetBrains Mono (code/accents) via Google Fonts |
| Icons | Inline SVG (no icon library, no external requests) |
| Image format | WebP (compressed via `ffmpeg`) |

---

## Project Structure

```
Portfolio/
├── index.html                          # Single-page entry point
├── README.md                           # You are here
├── assets/
│   ├── css/
│   │   └── style.css                   # All styling (themes + responsive)
│   ├── js/
│   │   └── main.js                     # Theme toggle, tabs, animations, counters
│   ├── images/
│   │   ├── profile.webp                # About section photo
│   │   ├── HrisSaaS.webp               # HRIS SAAS project image
│   │   ├── AiAgent.webp                # AI Voice Agent project image
│   │   └── ERP.webp                    # HR ERP project image
│   └── documents/
│       └── Saroar Jahan Sojib CV.pdf   # Resume PDF (linked from nav)
```

---

## Sections

1. **Hero** — Name, role, intro, CTA buttons + floating code window
2. **About Me** — Bio, achievement callout (99% perf gain), daily tech chips
3. **Experience** — Tabbed timeline of 3 work roles
4. **Skills** — 6 category cards (Backend, AI/ML, Databases, DevOps, Security, Architecture)
5. **Projects** — 3 featured projects + 4 noteworthy ones
6. **Achievements** — Animated stats + extras (ICPC, interview panel)
7. **Contact** — Email CTA + social links

---

## Running Locally

This is a static site — any HTTP server will do.

### Option 1: Python (already installed on most systems)

```bash
cd /path/to/Portfolio
python3 -m http.server 8000
```

Visit **http://localhost:8000**

### Option 2: Node.js

```bash
npx serve
```

### Option 3: VS Code Live Server

Install the **Live Server** extension → right-click `index.html` → "Open with Live Server".

---

## Deployment

The project deploys to any static host with zero configuration.

### Vercel (Recommended)

```bash
npm i -g vercel
cd /path/to/Portfolio
vercel
```

### Netlify

Drag the entire project folder onto **https://app.netlify.com/drop** — done.

### GitHub Pages

```bash
git init
git add .
git commit -m "feat: initial portfolio"
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```

Then in repo settings: **Pages → Source: `main` branch → Save**.

---

## Customizing

### Personal Info
Edit `index.html` — every section is well-structured. Update:
- `<title>`, `<meta>` tags (SEO)
- Hero name, title, description
- About text
- Experience tab content
- Project details

### Colors / Theme
Edit `assets/css/style.css` — all colors live in CSS custom properties at the top:

```css
html[data-theme="dark"] {
    --bg-primary: #0a0e1a;
    --accent: #64ffda;
    /* ... */
}

html[data-theme="light"] {
    --bg-primary: #f8fafc;
    --accent: #0891b2;
    /* ... */
}
```

### Images
Drop your own images into `assets/images/` and update the `<img src="...">` paths in `index.html`.

To convert PNG → WebP (saves ~90% file size):

```bash
ffmpeg -i input.png -c:v libwebp -quality 82 output.webp
```

### Resume / CV
Replace `assets/documents/Saroar Jahan Sojib CV.pdf` with your own PDF. The "Resume" button in the nav links to this file.

---

## Performance Notes

| Metric | Target |
|--------|--------|
| First Contentful Paint | < 1.0s |
| Largest Contentful Paint | < 1.5s |
| Total Blocking Time | < 50ms |
| Cumulative Layout Shift | < 0.05 |
| Lighthouse Score | 95+ (Performance, Accessibility, Best Practices, SEO) |

Optimizations applied:
- WebP image format (vs PNG)
- `loading="lazy"` on below-the-fold images
- Preconnect to Google Fonts
- No JavaScript frameworks
- Single CSS file (one HTTP request)

---

## Browser Support

Modern evergreen browsers (Chrome, Edge, Firefox, Safari) — last 2 versions.
Uses modern CSS features like `color-mix()`, `text-wrap: balance`, and `aspect-ratio`.
Graceful degradation for older browsers (still readable, just less polished).

---

## License

This is a personal portfolio. The design and code are released for inspiration only —
please do not clone it 1:1 for your own portfolio. Use it as a reference and build your own.

---

## Author

**Saroar Jahan Sojib** — Senior Software Engineer
Backend & AI Systems

- Email: saroarcse171@gmail.com
- LinkedIn: [linkedin.com/in/saroar-zahan-sojib](https://linkedin.com/in/saroar-zahan-sojib)
- GitHub: [github.com/Saroar-Sojib](https://github.com/Saroar-Sojib)

---

_Designed and built with attention to detail._
