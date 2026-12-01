# Wise Everlasting — Printing & Branding website

*Where quality meets creativity.*

A one-page website with a showreel video as the landing page, online ordering for portrait and canvas prints (PayFast), delivery options, order tracking, and WhatsApp ordering for custom work (mugs, branding, event boards).

## What's here

| Path | What it is |
|---|---|
| `index.html` | The whole website (HTML, CSS and JavaScript in one file). |
| `assets/` | Showreel video, photos, logo and fonts. |
| `order-tracking/` | Google Sheet script for orders and status tracking, with `SETUP.md`. |
| `video-source/` | The code that renders the showreel video, so it can be re-made with new photos. |

## Settings to fill in (bottom of `index.html`)

- `WHATSAPP_NUMBER` — currently 27730728345 (073 072 8345).
- `PAYFAST` — set `SANDBOX: false` and add the business's Merchant ID and Merchant Key to take real payments. While `SANDBOX` is true, payments are tests.
- `DELIVERY` — delivery prices in rand. R70 (PEP / PAXI) and R150 (courier) are placeholders.
- `ORDERS_API` — the Google Apps Script web app URL from `order-tracking/SETUP.md`. While empty, tracking runs in demo mode.

Before printing an order, check in the PayFast dashboard that the amount paid matches the order total.

## Prices on the site

| Size | Portrait | Canvas |
|---|---|---|
| A4 | R60 | R150 |
| A3 | R100 | R250 |
| A2 | R150 | R350 |
| A1 | R200 | R600 |
| A0 | R350 | R950 |

## Hosting

It's a static site: upload the folder to any web host (Netlify, Vercel, GitHub Pages, cPanel hosting). No build step.

## Re-making the video

Needs Node.js, Playwright with Chromium, and ffmpeg.

```bash
cd video-source
npm install playwright
node encode.js
```

This writes `assets/wise-everlasting-showreel.mp4` and the still images. Swap the files in `video-source/photos/` (same names) to use the business's own photos.

## Photos

The sample photos are from Unsplash (free to use). Replace them with photos of real Wise Everlasting work when available.
