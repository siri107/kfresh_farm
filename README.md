# Vajra Farms website

React 19 + Vite + React Router + Framer Motion.

```bash
npm install
npm run dev       # local development
npm run build     # production build in dist/
```

Node 20.19+ or 22.12+ is required.

## Before going live

| What | Where |
| --- | --- |
| Portal login URL (copy from the current site) | `src/config.js` → `loginUrl` |
| Existing enquiry API | `src/config.js` → `formEndpoint` |
| 3-day trial, map link, social links | `src/config.js` |
| Team and Kankrej / Sahiwal photos | `src/pages/Story.jsx` |
| Logo and product photos (current ones are cut from the design mockup) | `src/assets/images/`, `public/logo.webp` |
| Privacy Policy and Terms text | `src/pages/Legal.jsx` |
| Prices and contact details | `src/data/content.js` |

The enquiry form has no input validation, as requested.
While `formEndpoint` is empty it opens the visitor's email app; nothing is sent automatically.

## Hosting

`public/_redirects` (Netlify) and `public/.htaccess` (Apache) send all routes to `index.html`,
including the old `.html` URLs, which redirect to the new pages.
GitHub Pages deploys from the `main` branch via `.github/workflows/deploy.yml`; its workflow
adds a `404.html` fallback so BrowserRouter routes continue to work on direct visits and refreshes.

## Content notes

- Milk checks follow FSSAI's DART guide (https://eatrightindia.gov.in/dart/) and are labelled as screening only.
- Silage illustrations are simple drawings; replace with farm photos when available.
- The hero and farm images show generic cattle, not the Vajra Farms herd.
