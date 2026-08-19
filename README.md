# Mini Listing Interest Flow Backend

A simple production-style backend built with Node.js, Express, MongoDB and Mongoose, designed for a React Native frontend.

Tech stack
- Node.js
- Express
- MongoDB + Mongoose
- JWT for authentication
- bcryptjs for password hashing
- express-validator for validation
- helmet, cors, express-rate-limit for basic security

Installation
1. Clone the repo and cd into it.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file (use `.env.example` as template) and set `MONGO_URI`, `JWT_SECRET`.

Running
- Development (with nodemon): `npm run dev`
- Production: `npm start`

Seeding data
- Run `npm run seed` to create sample data (100 listings), one admin and one normal user.
- Seed credentials printed by seeder:
  - Admin: admin@example.com / Admin123!
  - User: user@example.com / User123!

API Endpoints
- GET /api/health - health check

Auth
- POST /api/auth/register - register user
- POST /api/auth/login - login, returns JWT

Items
- GET /api/items - listing with filters and pagination
  - Query params: category, areaCode, minPrice, maxPrice, status, page, limit
- POST /api/items - create item (admin only)
- GET /api/items/:id - get item details

Interests
- POST /api/interests - submit interest (authenticated)
- GET /api/interests/my - get authenticated user's interests
- GET /api/interests - admin only, list interests with pagination
- PATCH /api/interests/:id/status - admin only, update interest status

Authentication
- Use `Authorization: Bearer <token>` header. JWT payload contains `userId` and `role`.

Models (short)
- User: name, email, password (hashed), role
- Item: title, category, areaCode, price, status, description, sellerId
- Interest: itemId, userId, status (Pending/Approved/Rejected)

Filtering & Pagination
- Server side filtering performed via MongoDB queries on `category`, `areaCode`, `price` (min/max), `status`.
- Pagination via `page` and `limit` parameters. Default `page=1`, `limit=20`, max `limit=50`.

Security decisions
- Passwords hashed with `bcryptjs`.
- JWT used for stateless auth.
- Helmet, CORS, rate-limiter applied globally.
- Input validated using `express-validator`.
- Sensitive seller contact info is not exposed in public APIs.
- MongoDB indexes on `category`, `areaCode`, `price`, `status`, and a compound index for common filters to speed up queries.

Architecture (simple)
React Native (Axios) -> Express API -> MongoDB

Request flow (example: list screen)
1. React Native requests `GET /api/items` with filters.
2. Express builds a filtered MongoDB query and returns paginated results.
3. React Native displays the listings.

You can find the main files in `src/` (controllers, routes, models, middleware).

## Swagger Documentation

Start the backend:

```bash
npm run dev
```

Open the Swagger UI at:

http://localhost:5000/api-docs

Authorize using JWT:
1. Call `POST /api/auth/login` in the Swagger UI and copy the returned `token`.
2. Click the "Authorize" button in Swagger UI.
3. Enter `Bearer <token>` (include the word `Bearer`).
4. Call protected endpoints directly from Swagger.

