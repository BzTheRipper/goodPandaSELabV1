# GoodPandaV2

GoodPandaV2 is a full-stack application with a React/Vite frontend and a separate Express/MongoDB backend. The authentication API is available, but the frontend still uses a mock client-side flow until API integration is implemented.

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

The backend exposes `POST /api/auth/signup` and `POST /api/auth/login`.

Signup accepts `name`, `email`, `password`, and an optional `role`. Public signup roles are `customer` and `restaurant_owner`; admin accounts must be created through a protected administrative process. Login supports all three roles: `customer`, `restaurant_owner`, and `admin`.

### Development admin account

For local development only:

- Email: `admin@email.com`
- Password: `admin123`

Do not reuse these credentials in shared, staging, or production environments.

Passwords are stored as bcrypt hashes. Successful requests return a JWT and a user object containing `id`, `name`, `email`, and `role`. The frontend login and signup forms do not call these endpoints yet; they only demonstrate the temporary mock flow described in `AGENTS.md`.

## Backend development

Run these commands from the `backend/` directory:

    npm install
    npm run dev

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

After frontend changes, run `npm run build` from `frontend/`. After backend changes, run `npm start` or `npm run dev` from `backend/` with valid environment variables and verify the affected API behavior.

## Documentation maintenance

Keep this README and `AGENTS.md` updated periodically. Update them whenever project setup, structure, conventions, workflows, or user-facing behavior changes.


### Login Policy:
Customer
Restaurant Owner
Admin
-----------------------
### Signup Policy:
Customer
Restaurant Owner

## Stuff Policy
There should be a page inside the restaurant owners side and it will be dedicatedly made for the stuff and the stuff need password to access that page from where he can control the drones. The restaurant owner can change that pages password. There should be a stuff password too whichs OTP will directly go to the restaurant owners email.