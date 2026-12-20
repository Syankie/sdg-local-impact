# Sasto Khaja Koteshwor

A one-page website that compares the price of one simple dish (usually veg momo) at 15 places around Koteshwor, Kathmandu.

- **SDG:** SDG 2, Zero Hunger (affordable food)
- **Problem:** Prices for the same plate of momo differ a lot between shops, and nobody lists them in one place.
- **Who it helps:** students and office workers who eat out near Koteshwor every day.
- **Live link:** https://YOUR-USERNAME.github.io/sdg-local-impact/  (add your link here after publishing)

## Features
- Cards built from `data.json` with `fetch()`
- Search by name, area or dish (as you type)
- Filter by type of place, works together with search
- Sort by price, both ways
- Summary panel (count, how many are under Rs 200, average, cheapest) that changes with the search and filter
- Save places you like (kept in localStorage)
- "Add a place" form with checks and messages next to each field (new places kept in localStorage)
- Small price bar on each card, made with plain HTML and CSS

## Files
`index.html`, `style.css`, `script.js`, `data.json`, `sources.md`, `NETWORK.md`, `AI_LOG.md`

## How to run it
`fetch()` does not work when you double click `index.html`. Use the Live Server extension in VS Code, or open the GitHub Pages link.

## Important note about the data
The prices were read from online menus (Foodganj and Pathao Food) on 20 December 2026. They were not collected at the shops. See `sources.md`.
