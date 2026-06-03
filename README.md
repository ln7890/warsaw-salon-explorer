# Warsaw Salon Explorer

A full-stack web application to browse, filter, and manage hair & beauty salons in Warsaw.

## Tech Stack

- **Backend:** Node.js + Express — REST API serving salon data
- **Frontend:** React + React Router — SPA with listing, detail, and edit views
- **Storage:** JSON file (`backend/data/salons.json`) — simple, portable, no DB setup needed
- **Data source:** OpenStreetMap via Overpass API (see Data Collection section)

---

## Getting Started

### Prerequisites

- Node.js v16+ and npm

### 1. Install backend dependencies

```bash
cd backend
npm install
```

### 2. Collect salon data (optional — data already included)

```bash
# Fetch real data from OpenStreetMap (requires internet access)
npm run seed

# If OSM is unavailable (sandboxed environment), generate realistic data:
node scripts/generateSalons.js
```

### 3. Start the backend

```bash
# Development (auto-restart on changes):
npm run dev

# Production:
npm start
```

The API runs on **http://localhost:3001**

### 4. Install frontend dependencies & start

```bash
cd ../frontend
npm install
npm start
```

The app opens at **http://localhost:3000**

> The `"proxy": "http://localhost:3001"` in `frontend/package.json` forwards `/api` calls to the backend — no CORS issues in development.

---

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/salons` | List all salons (supports `?district=`, `?service=`, `?search=`, `?sort=rating\|name\|reviews`) |
| GET | `/api/salons/districts` | List all unique districts |
| GET | `/api/salons/services` | List all unique services |
| GET | `/api/salons/:id` | Get full salon details |
| PATCH | `/api/salons/:id` | Update salon fields |

---

## Data Collection

**Source:** [OpenStreetMap](https://www.openstreetmap.org/) via the [Overpass API](https://overpass-api.de/)

**Why OSM?**
- Free, no API key required
- Real, community-maintained data
- Covers all of Warsaw with named businesses and addresses

**What OSM provides:** Name, address, district (inferred from address), phone, website

**What OSM doesn't provide:** Ratings, review counts, price range — these are seeded with realistic random values and clearly documented as illustrative. In a production system, these would come from a review platform (Google Places API, Booksy, etc.) or a user-generated review system.

**Deduplication:** Salons are deduplicated by normalized name before saving.

**Data format:**

```json
{
  "id": 1,
  "name": "Style Vibe",
  "address": "ul. Marszałkowska 94, Warsaw",
  "district": "Śródmieście",
  "phone": "+48 505 212 101",
  "website": "https://www.stylevibe.pl",
  "services": ["Highlights", "Coloring", "Facial"],
  "priceRange": "$$",
  "rating": 3.6,
  "reviewCount": 42
}
```

---

## Project Structure

```
warsaw-salon-explorer/
├── backend/
│   ├── server.js              # Express app entry point
│   ├── db.js                  # JSON file read/write helpers
│   ├── routes/
│   │   └── salons.js          # All salon API routes
│   ├── scripts/
│   │   ├── fetchSalons.js     # Fetches real data from OSM Overpass API
│   │   └── generateSalons.js  # Generates realistic fallback data
│   └── data/
│       └── salons.json        # The data store (100+ salons)
├── frontend/
│   ├── public/index.html
│   └── src/
│       ├── App.js             # Router + layout
│       ├── App.css            # All styles
│       └── pages/
│           ├── SalonList.js   # Browse/filter page
│           └── SalonDetail.js # Detail + edit page
└── README.md
```

---

## Features

- **Browse** 100+ Warsaw salons in a responsive card grid
- **Search** by name, address, or district (live filter)
- **Filter** by district and/or service type
- **Sort** by rating, review count, or name
- **Detail view** with full salon info (address, phone, website, services)
- **Edit** any salon's details — changes persist to backend storage
- Clean, minimal UI designed for usability

---

## What I'd Improve With More Time

1. **Real ratings data** — Integrate Google Places API or Booksy to replace seeded ratings with real user reviews.

2. **Pagination** — For 100+ salons, add server-side pagination (e.g. `?page=1&limit=20`) instead of loading everything at once.

3. **SQLite or PostgreSQL** — The JSON file works well for this scale but a proper database would add query performance, atomic writes, and easier concurrent access.

4. **Richer OSM data** — OSM has `opening_hours`, `cuisine`, `wheelchair` tags etc. that could enrich the data.

5. **Map view** — Show salon locations on an interactive map (Leaflet + OSM tiles) alongside the list.

6. **Image support** — Profile images per salon, sourced from OSM or user uploads.

7. **User reviews** — Let visitors leave ratings and comments.

---

## Scaling to All of Poland

The current Overpass API query targets Warsaw (`area["name"="Warszawa"]`). To scale nationally:

1. **Run per-city queries** — Loop over all Polish cities/voivodeships using their OSM area IDs
2. **Paginate with bounding boxes** — Split Poland into a grid and query each cell to avoid Overpass timeouts
3. **Background job** — Schedule nightly re-fetches using a job queue (e.g. BullMQ + Redis) to keep data fresh
4. **Switch to PostgreSQL** — JSON file won't scale beyond ~10k records; use PostGIS for geo queries
5. **Enrich with commercial APIs** — For ratings/reviews, batch-query Google Places API with name+address to match and append review data
6. **Dedup across sources** — Use fuzzy name matching (e.g. Levenshtein distance) to deduplicate across OSM + Google + Booksy
