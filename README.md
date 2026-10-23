# NomNom food delivery

- `food-delivery/` – Next.js frontend (menu, cart, login/sign up, admin dashboard at `/admin`)
- `server/` – Express + MongoDB API

## Run locally

```bash
# API on http://localhost:1000
cd server
cp .env.example .env   # fill in MONGODB_URI and JWT_SECRET
npm install
npm run seed           # optional: starter menu when the database is empty
npm run dev

# Frontend on http://localhost:3000
cd food-delivery
npm install
npm run dev
```

The frontend calls `NEXT_PUBLIC_API_URL` (defaults to `http://localhost:1000`).

## Admin

Sign up on the site, then log in at `/admin` with the same account. While no admin
exists, the first account that logs in there becomes the admin; after that only
admins can open the dashboard.

## API

| Method | Path | Who |
| --- | --- | --- |
| POST | `/auth/sign-up`, `/auth/login`, `/auth/admin-login` | anyone |
| GET | `/food-categories`, `/foods` | anyone |
| POST/PUT/DELETE | `/food-categories[/:id]`, `/foods[/:id]` | admin |
| GET/PUT | `/orders/cart` | logged in |
| POST | `/orders` | logged in |
| GET | `/orders/mine` | logged in |
| GET | `/orders`, PATCH `/orders/status` | admin |

Logged-in requests send `Authorization: Bearer <token>` from the login response.

## Deployment (Vercel)

- Frontend project `food-delivery`, root `food-delivery/`, env `NEXT_PUBLIC_API_URL`.
- API project `food-delivery-api`, root `server/`, env `MONGODB_URI`, `JWT_SECRET`, `CLIENT_ORIGINS`.
- MongoDB Atlas must allow connections from Vercel (Network Access → `0.0.0.0/0`).
