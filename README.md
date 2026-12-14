# GoodPandaV2

GoodPandaV2 is a full-stack application with a React/Vite frontend and a separate Express/MongoDB backend. The frontend includes a public landing page, login/signup screens, and role-specific placeholder panels for customers, restaurant owners, and admins.

## Project structure

- `frontend/` — React and Vite application.
- `frontend/src/pages/` — Public landing page, panel role selection in `Panel.jsx`, and placeholder pages in `admin/`, `customer/`, and `restaurant-owner/`. The placeholders share `frontend/src/components/PanelLayout.jsx`.
- `frontend/src/store/useAuthStore.js` — frontend login state and authentication API requests (via `frontend/src/lib/axiosAPI.js`).
- `backend/` — Express API, MongoDB connection, authentication and restaurant routes.
- `docs/API.md` — **API guide for frontend work**: every endpoint, request and response examples, and how each field maps to the Figma design.
- `docker-compose.yml` — Runs the frontend and backend containers together.
- `AGENTS.md` — Repository conventions and instructions for coding agents. It is git-ignored, so each developer keeps their own copy.

## Frontend development

Run these commands from the `frontend/` directory:

```bash
npm install
npm run dev
npm run build
```

`npm run build` is the required validation command after frontend changes.

## Authentication API

Full examples and error codes are in [docs/API.md](docs/API.md).

| Endpoint | Request | Successful response |
| --- | --- | --- |
| `POST /api/auth/signup` | `fullname`, `email`, `phone`, `password`, `role` | `201` with the user object, `success`, and `message` |
| `POST /api/auth/login` | `identity` (email or phone) and `password` | `200` with the user object and `message` |
| `GET /api/auth/check` | Session cookie | `200` with the user object |
| `POST /api/auth/logout` | None | `200` with `message` and a cleared session cookie |

The user object has the same top-level fields in all three responses: `_id`, `fullname`, `email`, `phone`, `profilepic`, and `usertype` (the account role). The frontend relies on `usertype` to open the right panel, including after a page reload.

Signup accepts `customer` and `restaurant_owner`. Admin accounts are provisioned separately and use the same login endpoint. Phone numbers such as `1712345678`, `01712345678`, and `+8801712345678` are normalized to `+8801712345678`. Signup requires a full name of at most 100 characters, a valid and unique email, a unique phone number, and a password of at least six characters.

## Restaurant API

Full examples, the restaurant object, and how each field maps to the Figma screens are in [docs/API.md](docs/API.md).

| Endpoint | Who | Request | Successful response |
| --- | --- | --- | --- |
| `GET /api/restaurants` | Anyone | None | `200` with approved restaurants |
| `GET /api/restaurants/:id` | Anyone | None | `200` with one approved restaurant |
| `GET /api/restaurants/mine` | Restaurant owner | None | `200` with the owner's restaurant |
| `POST /api/restaurants` | Restaurant owner | `name`, `address`, `phone`; optional `description`, `image`, `isOpen` | `201` with `restaurant` and `message` |
| `PATCH /api/restaurants/mine` | Restaurant owner | Any of the create fields | `200` with `restaurant` and `message` |
| `GET /api/restaurants/admin` | Admin | Optional `?status=pending\|approved\|rejected` | `200` with restaurants and their owners |
| `PATCH /api/restaurants/:id/status` | Admin | `status`: `pending`, `approved` or `rejected` | `200` with `restaurant` and `message` |

Each restaurant owner can have one restaurant. New restaurants start as `pending` and customers see them only after an admin approves them. Editing a rejected restaurant sends it back to `pending`. Owner and admin endpoints return `401` when not logged in and `403` for the wrong role. More fields from the Figma design (category, delivery time and fee, price level, rating) are planned and listed in [docs/API.md](docs/API.md#planned-fields-not-in-the-backend-yet).

## Chat API

Live chat uses Socket.io: the connection needs the `jwt` login cookie, and every message is saved in MongoDB before it is delivered. Details are in [docs/API.md](docs/API.md#chat-messages).

| Endpoint | Who | Request | Successful response |
| --- | --- | --- | --- |
| `GET /api/messages/:userId` | Logged-in user | None | `200` with the chat between you and that user, oldest first |

## Menu API

Each dish belongs to one restaurant. Owners manage only their own restaurant's dishes; the server finds the restaurant from the login cookie. Details are in [docs/API.md](docs/API.md#menu).

| Endpoint | Who | Request | Successful response |
| --- | --- | --- | --- |
| `GET /api/menu/mine` | Restaurant owner | None | `200` with their dishes, newest first (`404` if they have no restaurant yet) |
| `POST /api/menu` | Restaurant owner | `name`, `price`, optional `description`, `image`, `isAvailable` | `201` with the new dish |
| `PATCH /api/menu/:id` | Restaurant owner (own dish) | Only the fields that changed | `200` with the updated dish |
| `DELETE /api/menu/:id` | Restaurant owner (own dish) | None | `200` with a message |
| `GET /api/restaurants/:id/menu` | Public | None | `200` with the dishes of an approved restaurant |

Passwords are stored as bcrypt hashes. Signup and login set an HTTP-only `jwt` cookie, which the browser sends with credentialed API requests.

## Backend development

Run these commands from the `backend/` directory:

```bash
npm install
npm run dev
```

For a production-style process, use `npm start`. Create `backend/.env` and set `MONGODB_URI`, a strong `JWT_SECRET`, `BACKEND_PORT_ENV=5000`, `FRONTEND_PORT_ENV=3000`, and `FRONTEND_ORIGIN=http://localhost:3000` for local development. `PORT` remains supported as a backend-port fallback.

The frontend uses `VITE_API_BASE_URL` for the API base URL and defaults to `http://localhost:5000/api`. Set it in a frontend `.env` file when the API is hosted elsewhere.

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

Keep this README, `docs/API.md` and `AGENTS.md` updated periodically. Any backend change to an endpoint or a response field must update `docs/API.md` in the same commit. Update them whenever project setup, structure, conventions, workflows, or user-facing behavior changes.


## Product policies

- Login supports customer, restaurant owner, and admin accounts.
- Signup supports customer and restaurant owner accounts.
- The landing page at `/` links to login and signup. Both open `/panel` for the account role returned by the API, and reloading restores the panel from the cookie session.
- The panel components include same-page navigation and static placeholder cards. The customer panel uses the login and signup pages' light-green palette, the admin panel uses blue, and the restaurant owner panel uses terracotta.
- A future restaurant-owner area will provide staff access for drone control. Staff access, password changes, and owner-email OTP verification are planned features and are not implemented yet.
