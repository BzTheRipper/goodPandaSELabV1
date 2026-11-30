# GoodPandaV2 Development Guide

This file describes the repository conventions and development context for contributors and coding agents.

## Project overview

GoodPandaV2 is a full-stack application. The frontend is currently initialized with React and Vite. The backend is not yet connected to the frontend.

## Repository structure

```text
GoodPandaV2/
├── frontend/          # React + Vite application
│   ├── src/            # React source code
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/           # Backend code; currently separate from frontend
├── .dockerignore
├── .gitignore
└── AGENTS.md
```

## Frontend commands

Run frontend commands from the `frontend/` directory:

```bash
cd frontend
npm install
npm run dev
npm run build
```

`npm run build` must pass after frontend changes.

## Frontend conventions

- Use JavaScript and JSX, not TypeScript.
- Use React functional components and hooks.
- Keep components small and focused.
- Prefer descriptive names for components, state variables, and event handlers.
- Keep reusable UI in `src/components/`.
- Keep page-level UI in `src/pages/`.
- Keep API and authentication logic in `src/services/` when the backend is connected.
- Keep styling in CSS files or a clearly documented styling system.
- Preserve the existing light-green visual tone unless a design change is explicitly requested.
- Use semantic HTML and accessible labels for forms and controls.

## General engineering principles

- Use encapsulation to keep implementation details private and expose only the interfaces that other modules need.
- Favor loose coupling and high cohesion so each module has a clear purpose and minimal dependencies on other modules.
- Maintain a very high standard of code quality, readability, and maintainability.
- Avoid deep nesting and complex logic; favor readability over cleverness.
- Separate concerns between UI, business logic, API calls, and data access.
- Create reusable modules and components instead of duplicating code.
- Write tests that act as documentation for expected behavior.
- Keep dependencies minimal and document the purpose of non-obvious dependencies.
- Follow consistent coding standards, including linting, formatting, and naming conventions.
- Keep functions small and focused on a single responsibility.
- Choose meaningful names for variables, functions, classes, and files.
- Use a clear folder structure, preferably feature-based or domain-based rather than a collection of unrelated files.
- Add concise comments to explain the purpose and boundaries of every modular code block when the structure or intent is not immediately obvious.
- Add a concise comment to every code block that currently has no comment, explaining its purpose without repeating the implementation.

## Current authentication behavior

Login and signup are currently mock client-side flows. Submitting either form opens the basic dashboard without contacting a backend. Do not treat this as real authentication.

When backend authentication is added:

1. Move authentication requests into `src/services/authService.js`.
2. Add loading and error states to the forms.
3. Never store passwords in frontend state or local storage.
4. Handle authentication tokens according to the backend security design.
5. Update this document and the frontend README with the API contract.

## Change workflow

1. Inspect the existing files before changing them.
2. Make the smallest change that satisfies the request.
3. Avoid changing unrelated backend or configuration files.
4. Run `npm run build` from `frontend/` after frontend changes.
5. Review the final changed-file list before finishing.
6. Periodically review and update both `README.md` and this `AGENTS.md` file so setup instructions, project conventions, architecture decisions, and agent guidance remain accurate.

## Documentation maintenance

- Update `README.md` whenever setup steps, available commands, project structure, user-facing behavior, or development workflows change.
- Update `AGENTS.md` whenever repository conventions, architectural boundaries, validation steps, or instructions for coding agents change.
- During periodic reviews, remove stale guidance and ensure the two documents do not contradict each other.
- Treat documentation updates as part of the same change as the code they describe.

## Generated and local files

The following should not be committed:

- `node_modules/`
- `dist/`
- local `.env` files
- logs
- editor-specific folders

These are covered by the repository `.gitignore` and `.dockerignore` files.
