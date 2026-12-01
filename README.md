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

## Current authentication behavior

Login and signup are mock client-side flows. Submitting either form opens the temporary dashboard without contacting a backend. This is not real authentication.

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