# Portfolio Website: Mikhail Jonathan

Static personal portfolio showcasing Data Analyst, Business Intelligence, and Business Analyst projects, certifications, and technical skills.

Live site: https://mikhailjonathan24.github.io/portfolio-mikhail/

## Tech Stack
- HTML5, CSS3, vanilla JavaScript
- Tailwind CSS (Play CDN)
- GSAP + ScrollTrigger (heading reveals)
- Motion (card entrance, hover, and press gestures)
- Lenis (smooth scroll)

## Structure
```text
.
├── .gitignore
├── README.md
├── favicon.ico
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── archive/          # Preserved source photo and legacy logo backup (not loaded by site)
    ├── branding/
    │   ├── logos/        # Signal Peak M SVG marks and lockups
    │   ├── variants/     # Monochrome and 512px PNG exports
    │   ├── web-icons/    # PWA icons, favicon.svg, and site.webmanifest
    │   ├── og-image.png
    │   └── MJMP-Guidelines.md
    ├── certifications/   # Original certificate PDFs and PNGs grouped by issuer
    ├── cv/               # Downloadable CV PDF (ATS-friendly, compressed)
    ├── images/
    │   ├── previews/     # Optimized WebP thumbnails for hero, projects, and certs
    │   └── skills/       # Tool logo PNGs
    └── projects/         # Full-resolution project slides, dashboards, and PDFs (01-10)
```

## Features
- 60-30-10 Ocean Blue palette with Amber/Gold (`#F59E0B`) primary CTAs
- Light and dark mode with pre-paint theme initialization
- Desktop floating pill navbar and mobile bottom tab bar with accessible `More` sheet
- Dynamic tool filtering across 10 projects (`Python`, `Power BI`, `Tableau`, `Looker Studio`, `Sheets & Excel`, `SQL & R`)
- Project modals with concise `Problem` / `Approach` / `Findings` case studies and verified GitHub source links
- Keyboard navigation (`Tab`, `Enter`, `Space`, `Escape`), skip link, focus traps, and `prefers-reduced-motion` support

## Local Preview
Open `index.html` through any local static server (for example `python -m http.server 8000` and visit `http://localhost:8000`).
