# GoodPandaV2

GoodPandaV2 is a full-stack application with a React/Vite frontend and a separate Express/MongoDB backend. The backend authentication API is implemented, while the frontend currently demonstrates a mock client-side flow and does not call the API.

## Project structure

- `frontend/` — React and Vite application.
- `backend/` — Express API, MongoDB connection, and authentication routes.
- `docker-compose.yml` — Runs the frontend and backend containers together.
- `AGENTS.md` — Repository conventions and instructions for coding agents.

## Frontend development

Run these commands from the `frontend/` directory:

```bash
npm install
npm run dev
npm run build
```

`npm run build` is the required validation command after frontend changes.

## Authentication API

The backend exposes these authentication endpoints:

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/check`

Signup accepts `name`, `email`, `phone`, `password`, and an optional `role`. `phone` is the 10 digits after `+880`, starting with `1` (for example `1712345678`); it must be unique and is stored as `+8801712345678`. Public signup roles are `customer` and `restaurant_owner`; admin accounts must be created through a protected administrative process. Login supports all three roles: `customer`, `restaurant_owner`, and `admin`. It accepts `password` and an `identifier`, which is either the email or the phone number (`1712345678`, `01712345678`, or `+8801712345678`). The older `email` field still works.

### Development admin account

For local development only:

- Email: `admin@email.com`
- Password: `admin123`

Do not reuse these credentials in shared, staging, or production environments.

Passwords are stored as bcrypt hashes. Successful signup and login requests return a JWT and a user object containing `id`, `name`, `email`, `phone`, and `role`. They also set an HTTP-only `jwt` cookie for browser sessions. The check endpoint accepts that cookie or a bearer token and returns the current user.

## Backend development

Run these commands from the `backend/` directory:

```bash
npm install
npm run dev
```

For a production-style process, use `npm start`. Copy `backend/.env.example` to `backend/.env` and set `MONGODB_URI` and a strong `JWT_SECRET` before starting the API. The default API port is `5000`.

## Docker Compose

From the repository root, run `docker compose up --build`. The frontend is exposed on `http://localhost:3000` and the backend on `http://localhost:5000`.

### Docker dependency troubleshooting

If Vite reports `Failed to resolve import` or the backend reports `ERR_MODULE_NOT_FOUND` for a package that is already listed in the relevant `package.json`, Docker may be using a stale `/app/node_modules` volume. This can happen after adding a dependency such as `react-router-dom`. From the directory containing the relevant Compose file, remove the volumes and rebuild:

```bash
docker compose down -v
docker compose up --build
```

If the error persists, force a clean image rebuild:

```bash
docker compose down -v
docker compose build --no-cache
docker compose up
```

## Validation

After frontend changes, run `npm run build` from `frontend/`. After backend changes, run `npm start` or `npm run dev` from `backend/` with valid environment variables and verify the affected API behavior. Backend startup fails clearly when `MONGODB_URI` is missing or the database connection cannot be established.

## Documentation maintenance

Keep this README and `AGENTS.md` updated periodically. Update them whenever project setup, structure, conventions, workflows, or user-facing behavior changes.


## Product policies

- Login supports customer, restaurant owner, and admin accounts.
- Signup supports customer and restaurant owner accounts.
- The mock frontend login and signup forms let you preview the role-specific empty dashboards for each account type. This selection is client-side only until the frontend is connected to the backend authentication API.
- A future restaurant-owner area will provide staff access for drone control. Staff access, password changes, and owner-email OTP verification are planned features and are not implemented yet.
