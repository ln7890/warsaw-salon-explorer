# Warsaw Salon Explorer
 
A simple app to browse hair & beauty salons in Warsaw.
 
---
 
## Stack
 
- **Backend:** Node.js + Express
- **Frontend:** React + React Router
- **Storage:** JSON file
- **Data source:** OpenStreetMap / Overpass API
---
 
## Getting Started
 
```bash
# Backend
cd backend
npm install
npm start
 
# Frontend (open a new terminal)
cd frontend
npm install
npm start
```
 
- Backend runs on `http://localhost:3001`
- Frontend runs on `http://localhost:3000`
---
 
## API
 
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/salons` | List salons — supports `?district=`, `?service=`, `?search=`, `?sort=` |
| `GET` | `/api/salons/:id` | Get a single salon by ID |
| `PATCH` | `/api/salons/:id` | Update a salon |
 
---
 
## Data
 
Salon data is fetched from OpenStreetMap real names, addresses, and phone numbers. 
Ratings and price ranges are seeded, since OSM doesn't provide them.
 
To re-fetch fresh data:
 
```bash
cd backend
npm run seed
```
 
---
 
## What I'd Improve
 
- Pull real ratings from Google Places or Booksy
- Add a map view
- Move from JSON to SQLite or PostgreSQL
