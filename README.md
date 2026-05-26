# QuickMart POS — Project

This repository contains a simple POS frontend and a Node.js + Express backend using MongoDB.

## Structure

- `Pos-frontend/` — Front-end static files (HTML/CSS/JS)
- `backend/` — Node.js Express backend, MongoDB models and API routes

## Admin account (for instructor/demo)
- Username: **admin**
- Password: **admin123**

> The seed script (`npm run seed`) will create this admin user and some sample products if MongoDB is running.

## Prerequisites
- Node.js (v16+ recommended)
- npm
- MongoDB (local or Atlas)

## Setup and Run (local)

1. Open a terminal and start MongoDB (example for local mongodb service on Windows):

```powershell
# If MongoDB installed as a Windows service
net start MongoDB

# Or run mongod with a data directory
mongod --dbpath "C:\data\db"
```

2. Install backend dependencies and seed database:

```powershell
cd backend
npm install
npm run seed
```

3. Start backend server (this also serves the frontend):

```powershell
npm start
```

Server will run at: `http://localhost:5000`

4. Open the URL in a browser. Use the admin credentials above to login.

## API Endpoints (summary)
- `POST /api/auth/login` — Login
- `POST /api/auth/register` — Register (for initial setup)
- `GET /api/products` — List products (protected)
- `POST /api/products` — Create product (protected)
- `GET /api/orders` — List orders (protected)
- `POST /api/orders` — Create order (protected)
- `GET /api/dashboard/stats` — Dashboard stats (protected)

Protected routes require `Authorization: Bearer <token>` header returned by the login endpoint.

## Notes
- The backend serves the static `Pos-frontend` folder, so you only need the backend server running to view the site.
- If you prefer to run frontend separately for development, you can serve `Pos-frontend` with a static server (e.g., `python -m http.server 5500`) but remember API requests must point to `http://localhost:5000`.

## Troubleshooting
- If you see a `Server error` alert when logging in, it usually means the backend cannot connect to MongoDB.
- Make sure MongoDB is running before starting the backend server.
- Check `backend/.env` and confirm `MONGODB_URI` points to your database.
- If `npm run seed` fails with connection errors, start MongoDB first, then run the seed command again.
- If Node.js isn't installed, download from https://nodejs.org/.

---

If you want, I can also add a short guide for deploying this app with Docker or provide Postman collection for testing the APIs.