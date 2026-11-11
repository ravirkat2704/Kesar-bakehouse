# Kesar Bakehouse (Vite + React + Three.js + GSAP + Framer Motion + Node/Express)
npm install && npm run dev   -> site on http://localhost:5173 (API proxied to :3001)
npm run build && npm start   -> production build served by Express on :3001
## Images
Each item shows, in order: /public/images/<slug>.jpg (your real photo) -> online stock photo (loremflickr, keyword-matched) -> emoji.
Slugs are in server/menu.json ("slug"). Drop real product photos named by slug into public/images/ and they are used automatically.
Edit menu items/prices in server/menu.json. Orders post to /api/orders (in memory; GET /api/orders lists them).
