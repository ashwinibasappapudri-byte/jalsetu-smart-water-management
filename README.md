# JalSetu Belagavi – Frontend (Citizen Dashboard + Login + Admin)

Plain HTML5 / CSS3 / vanilla JavaScript. No build step, no framework. Leaflet + OpenStreetMap for maps, Font Awesome for icons (both loaded from CDN – **internet is needed for maps and icons**).

## Run
1. Open the folder in VS Code and start **Live Server** on `login.html` (or just open `login.html`).
2. Choose **Citizen**, enter any text for ID/password (demo only – nothing is verified) → opens `index.html`.
3. Admin login opens the existing `admin.html` (unchanged).

## Structure
```
index.html              Citizen dashboard (all citizen pages)
css/    style, dashboard, booking, tracking, responsive
js/     app (config, demo data, helpers) · navigation · booking · tracking
        complaints (report + emergency + my complaints) · notifications · profile
assets/images/          logo.svg, water-hero.svg
login.html/.css/.js     Login (unchanged)   admin.html/.css/.js  Admin (unchanged)
```

## Easy to change (js/app.js → `JS.cfg`, `JS.schedule`, `JS.sources`, `JS.areas`)
- Prices: `JS.cfg.prices` (litres → ₹) and `deliveryFee`
- Time slots: `JS.cfg.slots`; supply schedule: `JS.schedule`; water sources: `JS.sources`

## Demo behaviour
- Orders, complaints, notifications and profile are saved in `localStorage` (keys `jalsetu_*`). To reset, clear site data.
- Tanker tracking is **simulated demo data** (sample GPS, straight demo route). Press *Start Simulation* in Live Tanker Tracking.
- Some time slots show as "Full" on purpose (demo availability rule in `booking.js`).
- "Demo: advance status" in complaint details simulates the authority updating a complaint.

## Backend integration later
All reads/writes go through `JS.store.get/set` (and `JS.cfg.api` is reserved for the base URL). Replace these calls with `fetch()` to Node.js REST endpoints, e.g. `POST /orders`, `GET /orders`, `POST /complaints`, `GET /notifications`.
Login is frontend-only; real authentication and role checks must be done on the server.
