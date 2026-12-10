# Cadence — Calm Focus Timer & Deep Work Companion

**Author:** Karan Ohol  
**Track:** Web Development & Designing  
**Task:** Level 1, Task 1 — Landing Page (Oasis Infobyte SIP)

## Project Overview
Cadence is a responsive static landing page for a fictional distraction-free focus timer and deep-work companion app. It is built with **HTML5 and CSS3 only** (zero JavaScript), focusing on semantic markup, accessible contrast, fluid typography, and responsive CSS Grid/Flexbox layouts.

## Features
- **Sticky Navigation Bar:** Stays anchored at the top with smooth CSS anchor scrolling (`scroll-behavior: smooth`) and `scroll-padding-top` clearance so section headings are never covered.
- **Hero Section:** Features a clear value proposition, primary and secondary call-to-action buttons, and a custom CSS/inline-SVG focus timer card.
- **Three Content Sections:**
  - **Features:** 3-column responsive grid highlighting Adaptive Intervals, Gentle Soundscapes, and Daily Intention Log.
  - **About:** 2-column layout pairing product philosophy with key metrics.
  - **Testimonials:** 3-column grid of user quotes.
- **Footer:** Includes brand summary, quick navigation links, and placeholder contact/social links.

## Tech Stack
- **HTML5** (semantic elements: `header`, `nav`, `main`, `section`, `article`, `figure`, `footer`)
- **CSS3** (custom properties in `:root`, Flexbox, CSS Grid, `clamp()`, media queries)
- **No JavaScript**

## Folder Structure
```text
OIBSIP/WebDev-L1-LandingPage/
├── index.html
├── css/
│   └── style.css
├── screenshots/
│   ├── desktop.png
│   ├── tablet.png
│   └── mobile.png
├── README.md
└── demo-notes.md
```

## How to Run
Open `index.html` directly in any modern web browser, or serve the folder with a local static server.

## Screenshots
- **Desktop (1440px):** `screenshots/desktop.png`
- **Tablet (768px):** `screenshots/tablet.png`
- **Mobile (375px):** `screenshots/mobile.png`

## Mandatory Checklist Mapping
| # | Requirement | Status | Implementation Evidence |
|---|-------------|--------|-------------------------|
| 1 | Fixed/sticky nav with >= 3 anchor links | PASS | `.site-header` (`position: sticky; top: 0`) with `#features`, `#about`, `#testimonials`, `#contact` |
| 2 | Hero with headline, subheadline, CTA | PASS | `.hero` with `h1.hero-title`, `p.hero-subtitle`, `a.btn.btn-primary` |
| 3 | At least 2 content sections (3 built) | PASS | `#features`, `#about`, `#testimonials` |
| 4 | Footer with contact/social links | PASS | `footer#contact.site-footer` with email, GitHub, LinkedIn links |
| 5 | Consistent colour palette in `:root` | PASS | `:root` variables (`--color-bg`, `--color-accent`, `--color-text`, etc.) in `css/style.css` |
| 6 | Responsive at 320–1440px, no horizontal scroll | PASS | CSS Grid/Flexbox + breakpoints (`960px`, `640px`, `360px`); verified 0px overflow |
| 7 | No overlap, `box-sizing: border-box`, `scroll-padding-top` | PASS | Global `box-sizing: border-box`, `html { scroll-padding-top: 5rem; }` |
| 8 | Clean typography with >= 2 sizes & font stack | PASS | System font stack (`--font-sans`), `1rem` body, `clamp()` headings |

## Assumptions
- Used a system font stack instead of external Google Fonts so the page renders reliably offline with zero network dependencies.
- Used inline SVG and CSS shapes instead of external images to avoid third-party asset dependencies.
- Placeholder contact/social links (`hello@cadence.example.com`, GitHub, LinkedIn) point to `#contact` or example addresses for static demonstration.

## Future Improvements
- Add a dark-mode theme toggle using CSS `prefers-color-scheme`.
- Add interactive timer functionality in a future JavaScript-enabled version.
