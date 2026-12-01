# GoodPandaV2

GoodPandaV2 is a full-stack application with a React and Vite frontend. The backend is currently separate and is not connected to the frontend.

## Project structure

- `frontend/` — React and Vite application.
- `backend/` — Separate backend code.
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

Passwords are stored as bcrypt hashes. Set `MONGODB_URI` and a strong `JWT_SECRET` in `backend/.env` before starting the backend. Successful requests return a JWT and a user object containing `id`, `name`, `email`, and `role`.

## Documentation maintenance

Keep this README and `AGENTS.md` updated periodically. Update them whenever project setup, structure, conventions, workflows, or user-facing behavior changes.
