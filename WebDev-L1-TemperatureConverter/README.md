# Temperature Converter — Celsius, Fahrenheit & Kelvin

**Author:** Karan Ohol  
**Track:** Web Development & Designing  
**Task:** Level 1, Task 3 — Temperature Converter Website (Oasis Infobyte SIP)

## Project Overview
An interactive temperature converter built with **HTML5, CSS3, and Vanilla JavaScript** (zero external libraries, no `eval()`, `addEventListener` only). It converts between Celsius, Fahrenheit, and Kelvin simultaneously with real-time input validation and absolute-zero boundary checks.

## Features
- **Real-Time Validation:** Rejects empty input, letters, multiple dots, standalone `-` or `.`, `Infinity`, `NaN`, and exponent junk (`1e999`), while accepting negatives, decimals, and leading `+`.
- **Simultaneous Output:** Displays Celsius (`°C`), Fahrenheit (`°F`), and Kelvin (`K`) results together, rounded to 2 decimal places with no `-0.00`.
- **Absolute Zero Protection:** Rejects temperatures below `-273.15 °C`, `-459.67 °F`, or `0 K` with a friendly error message.
- **Accessible & Responsive:** `aria-live="polite"` regions for errors/results, `320px`–`1440px` responsive layout with zero horizontal scrolling.

## Tech Stack
- **HTML5**
- **CSS3** (custom properties in `:root`, Flexbox, CSS Grid)
- **Vanilla JavaScript** (`js/script.js`)

## Folder Structure
```text
OIBSIP/WebDev-L1-TemperatureConverter/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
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
| B1 | `type="text"` + `inputmode="decimal"`, real-time `input` validation | PASS | `#temp-input` + `validateTemperatureInput()` in `js/script.js` |
| B2 | Unit selector with `<label>` | PASS | `#unit-select` with `<label for="unit-select">` |
| B3 | Show all output units simultaneously | PASS | `#result-c`, `#result-f`, `#result-k` updated together |
| B4 | Convert button + Enter key support | PASS | `<button type="submit" id="convert-btn">` inside `<form id="converter-form">` |
| B5 | Rounded to 2 decimals, no `-0.00`, `°C`/`°F`/`K` | PASS | `roundTwo()` in `js/script.js` |
| B6 | Absolute zero checks with friendly message | PASS | `validateTemperatureInput()` checks `-273.15 °C`, `-459.67 °F`, `0 K` |
| B7 | Clean, centred, responsive 320–1440px, accessible | PASS | Verified in browser (`0px` overflow, `aria-live="polite"`) |

## Test Results (Node.js & Browser)
All 16 automated Node unit tests (`node -e`) and 4 interactive browser tests passed:
- `0 °C` -> `0.00 °C`, `32.00 °F`, `273.15 K` (PASS)
- `100 °C` -> `100.00 °C`, `212.00 °F`, `373.15 K` (PASS)
- `-40 °C` -> `-40.00 °C`, `-40.00 °F`, `233.15 K` (PASS)
- `32 °F` -> `0.00 °C`, `32.00 °F`, `273.15 K` (PASS)
- `0 K` -> `-273.15 °C`, `-459.67 °F`, `0.00 K` (PASS)
- `-273.15 °C` allowed (PASS); `-273.16 °C`, `-459.68 °F`, `-1 K` rejected (PASS)
- `"abc"`, `""`, `"1.2.3"`, `"-"`, `"1e999"`, `"Infinity"`, `"NaN"` rejected (PASS); `"+25"` accepted (PASS)

## Assumptions
- Used Celsius as the internal pivot unit for all conversions.

## Limitations & Future Improvements
- Could add Rankine (°R) or a conversion history list in a future update.
