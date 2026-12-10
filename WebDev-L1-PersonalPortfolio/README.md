# Personal Portfolio — Karan Ohol

**Author:** Karan Ohol  
**Track:** Web Development & Designing  
**Task:** Level 1, Task 2 — Personal Portfolio (Oasis Infobyte SIP)

## Project Overview
A responsive personal portfolio website built with **HTML5 and CSS3 only** (zero JavaScript), serving as a digital résumé showcasing my profile, skills, Oasis Infobyte projects, and contact information.

## Features
- **Sticky Navigation:** Smooth CSS anchor scrolling (`scroll-behavior: smooth`) with `scroll-padding-top` clearance.
- **Hero Section:** Name, role title ("Aspiring Web Developer"), and custom inline-SVG "KO" initials avatar.
- **About Me & Skills:** Honest beginner-level summary and a 6-card responsive skills grid.
- **Projects Section:** Cards for Landing Page (Cadence), Temperature Converter, and a "Coming Soon" placeholder.
- **Contact Section:** `mailto:oholkaran3@gmail.com` link plus GitHub and LinkedIn (placeholder) icon links.

## Tech Stack
- **HTML5** (semantic elements: `header`, `nav`, `main`, `section`, `article`, `footer`)
- **CSS3** (custom properties in `:root`, Flexbox, CSS Grid, `clamp()`, media queries)
- **No JavaScript**

## Folder Structure
```text
OIBSIP/WebDev-L1-PersonalPortfolio/
├── index.html
├── css/
│   └── style.css
├── screenshots/
│   ├── desktop.png
│   ├── tablet.png
│   └── mobile.png
├── title-card/
│   ├── title-card.html
│   └── title-card.png
├── README.md
└── demo-notes.md
```

## How to Run
Open `index.html` directly in any modern web browser.

## Screenshots
- **Desktop (1440px):** `screenshots/desktop.png`
- **Tablet (768px):** `screenshots/tablet.png`
- **Mobile (375px):** `screenshots/mobile.png`

## Mandatory Checklist Mapping
| # | Requirement | Status | Implementation Evidence |
|---|-------------|--------|-------------------------|
| A1 | Profile/hero with name, role, "KO" avatar | PASS | `.hero` with `h1.hero-title`, `.hero-role`, inline SVG `KO` avatar |
| A2 | About Me section (2–3 honest sentences) | PASS | `#about` section with `.about-card` |
| A3 | Skills grid/list | PASS | `#skills` with 6 `.skill-card` items in `.skills-grid` |
| A4 | >= 2 project cards + Coming Soon card | PASS | `#projects` with Landing Page (Cadence), Temperature Converter, and Coming Soon cards |
| A5 | Contact with email, GitHub, LinkedIn SVG | PASS | `#contact` with `mailto:oholkaran3@gmail.com`, GitHub, and LinkedIn (placeholder) |
| A6 | Sticky nav + smooth scroll + `scroll-padding-top` | PASS | `.site-header` (`position: sticky`), `html { scroll-behavior: smooth; scroll-padding-top: 5rem; }` |
| A7 | Consistent `:root` palette & font stack | PASS | `:root` custom properties and `--font-sans` in `css/style.css` |
| A8 | Responsive 320–1440px, no overflow/overlap | PASS | Verified in browser at 320, 375, 768, 1024, 1440px (`0px` overflow, `0` overlaps) |

## Assumptions
- Used a system font stack so the site renders reliably offline.
- LinkedIn link is marked as a placeholder (`#contact`) until a public profile URL is added.

## Limitations & Future Improvements
- Add a downloadable PDF résumé link and dark-mode support via `prefers-color-scheme`.
