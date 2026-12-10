# GoodPanda API guide (for frontend)

Everything the frontend needs to call the backend: addresses, what to send, what comes back, and which screen in the Figma design each field is for.

## Basics

- **Base URL:** `http://localhost:5000/api` in development (`VITE_API_BASE_URL` in the frontend).
- **Login cookie:** the backend sets an HTTP-only `jwt` cookie on signup and login. Send every request with credentials so the cookie goes along. `frontend/src/lib/axiosAPI.js` already does this with `withCredentials: true`.
- **Body:** send JSON.
- **Errors:** every error is JSON with a `message` you can show to the user, e.g. in a toast:

  ```json
  { "message": "Enter the 10 digits after +880, starting with 1." }
  ```

| Status | Meaning |
| --- | --- |
| `400` | Something in the request is missing or wrong. Show `message`. |
| `401` | Not logged in, or the session expired. Send the user to login. |
| `403` | Logged in, but this role is not allowed to do that. |
| `404` | Not found. |
| `409` | Already exists (same email, phone, or a second restaurant). |
| `500` | Server problem. Show a generic error. |

- **Money:** plain numbers in **taka (৳)**. The Figma design shows `$`; show `৳` in the app.
- **Phone numbers:** accept `1712345678`, `01712345678` or `+8801712345678`. The backend always returns `+8801712345678`.

---

## Auth

### The user object

Signup, login and check all return the same fields at the top level:

```json
{
  "_id": "665f1c...",
  "fullname": "Alex Rahman",
  "email": "alex@example.com",
  "phone": "+8801712345678",
  "profilepic": "",
  "usertype": "customer"
}
```

`usertype` is `customer`, `restaurant_owner` or `admin`. Use it to pick the panel.

### `POST /auth/signup`

Anyone. Creates a customer or restaurant owner and logs them in.

```json
{ "fullname": "Alex Rahman", "email": "alex@example.com", "phone": "01712345678", "password": "secret1", "role": "customer" }
```

`role` is `customer` or `restaurant_owner` (admins cannot sign up). Full name is at most 100 characters. Email must look like `name@example.com` (it is saved in lowercase). Password is at least 6 characters.

Possible `400` messages to show the user: `"All credentials are required"`, `"Full name must be 100 characters or less."`, `"Enter a valid email address."`, `"Enter the 10 digits after +880, starting with 1."`, `"Password must be at least 6 characters."`. `409` if the email or phone is already used.
Returns `201` with the user object plus `success: true` and `message`.

### `POST /auth/login`

Anyone. `identity` is an email or a phone number.

```json
{ "identity": "alex@example.com", "password": "secret1" }
```

Returns `200` with the user object plus `message`. Wrong details give `400` `"Invalid credentials"`.

### `GET /auth/check`

Call when the app loads to restore the session after a refresh.
Returns `200` with the user object, or `401` if not logged in.

### `POST /auth/logout`

Clears the cookie. Returns `200` with `message`.

---

## Restaurants

### The restaurant object

```json
{
  "_id": "6660a2...",
  "owner": "665f1c...",
  "name": "Artisan Pizza Lab",
  "description": "Crafting Neapolitan-style naturally fermented pizzas...",
  "address": "House 12, Road 5, Dhanmondi, Dhaka",
  "phone": "+8801799999999",
  "image": "https://example.com/pizza.jpg",
  "isOpen": true,
  "status": "approved",
  "createdAt": "2026-12-09T10:00:00.000Z",
  "updatedAt": "2026-12-09T10:00:00.000Z"
}
```

| Field | Type | How to show it (Figma) |
| --- | --- | --- |
| `name` | text, required, max 100 | Card title / page heading |
| `description` | text, max 500 | Restaurant page intro |
| `address` | text, required, max 200 | Owner panel |
| `phone` | text, required | Owner panel |
| `image` | link (text) | Card photo / page banner. Empty string = use a placeholder |
| `isOpen` | true/false. Default true | "OPEN NOW" badge |
| `status` | `pending`, `approved`, `rejected` | Owner panel and admin approvals. Customers only ever get `approved` ones, so "Verified Partner" can always show for them |

### Planned fields (not in the backend yet)

The Figma restaurant list and restaurant page show more than the backend stores today. These will be added when the frontend for those screens is built. **Ask the backend team when you start on them** so the names below can be agreed and added.

| Figma shows | Planned field |
| --- | --- |
| Filter buttons: Pizza & Italian, Burgers & Grill, Asian, Healthy & Bowls, Dessert | `category`, plus a `?category=` filter on the list |
| `Italian • Wood-fired Pizza • Halal Friendly` | `cuisines`: list of short tags |
| `⏱ 20–30 min` | `deliveryTimeMin`, `deliveryTimeMax` in minutes |
| `$1.99 delivery fee` / "Free delivery" | `deliveryFee` in taka (0 = free) |
| `$15.00 Min. Order` | `minOrder` in taka |
| `$$` | `priceLevel`: 1, 2 or 3 |
| `★ 4.8 (420+)` | rating, calculated from customer reviews |
| "Staff Pick", "Free Delivery over $25" | promotion badges |

Until then, hide these parts of the design or use placeholder values.

### `GET /restaurants`

Anyone. Approved restaurants, newest first. Returns `200` with a list of restaurant objects.

### `GET /restaurants/:id`

Anyone. One approved restaurant. `404` if it does not exist or is not approved.

### `GET /restaurants/mine`

Restaurant owner. Their own restaurant, whatever its status. `404` if they have not created one yet, so show a "Create your restaurant" form.

### `POST /restaurants`

Restaurant owner. Creates their restaurant (one per owner). It starts as `pending`.
Required: `name`, `address`, `phone`. Optional: `description`, `image`, `isOpen`.

```json
{
  "name": "Artisan Pizza Lab",
  "address": "House 12, Road 5, Dhanmondi, Dhaka",
  "phone": "01799999999",
  "description": "Neapolitan-style pizzas from a wood-fired oven.",
  "image": "https://example.com/pizza.jpg"
}
```

Returns `201` with `{ restaurant, message }`. `409` if they already have one.

### `PATCH /restaurants/mine`

Restaurant owner. Send only the fields that changed, e.g. `{ "isOpen": false }`.
Returns `200` with `{ restaurant, message }`. If the restaurant was `rejected`, editing sends it back to `pending` for another review.

### `GET /restaurants/admin`

Admin. Every restaurant, newest first, with the owner's `fullname`, `email` and `phone` filled in under `owner`.
Add `?status=pending` for the approvals list.

### `PATCH /restaurants/:id/status`

Admin. Approve or reject:

```json
{ "status": "approved" }
```

`status` is `approved`, `rejected` or `pending`. Returns `200` with `{ restaurant, message }`.
