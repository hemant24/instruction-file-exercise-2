# CLAUDE.md

## Project Overview

This is a full-stack Task Manager application. It consists of a Node.js/Express backend REST API and a React frontend built with Vite. The backend stores tasks in memory. The frontend communicates with the backend through a Vite dev server proxy.

Stack:
- Backend: Node.js, Express, Jest, Supertest, ESLint
- Frontend: React 18, Vite, Vitest, React Testing Library, CSS Modules, ESLint
- Package manager: npm workspaces

## Repository Map

- `backend/` — Express REST API
- `backend/src/routes/tasks.js` — route handlers (keep thin, no business logic)
- `backend/src/services/taskService.js` — all business logic and in-memory state
- `backend/src/middleware/validate.js` — all input validation middleware
- `backend/src/middleware/errorHandler.js` — central error formatter (do not modify)
- `backend/src/helpers/response.js` — successResponse() and errorResponse() helpers
- `backend/tests/routes/` — integration tests via Supertest
- `backend/tests/services/` — unit tests for the service layer
- `backend/tests/fixtures/tasks.js` — shared seed data for tests (read-only)
- `frontend/` — React application
- `frontend/src/api/tasks.js` — all API calls go here only
- `frontend/src/hooks/useTasks.js` — task state management hook
- `frontend/src/components/` — React components (one file per component, PascalCase)
- `frontend/src/test/setup.js` — Vitest global test setup

## Commands

### Installing Dependencies

Install everything from the root:
```bash
npm install
```

Install backend only:
```bash
cd backend && npm install
```

Install frontend only:
```bash
cd frontend && npm install
```

### Backend Commands

Run all backend tests (always use this, not jest directly):
```bash
cd backend && npm test
```

Run backend route tests only:
```bash
cd backend && npm run test:routes
```

Run backend service tests only:
```bash
cd backend && npm run test:services
```

Lint backend:
```bash
cd backend && npm run lint
```

Start backend dev server:
```bash
cd backend && npm run dev
```

### Frontend Commands

Start frontend dev server (requires backend running on port 3000):
```bash
cd frontend && npm run dev
```

Run frontend tests:
```bash
cd frontend && npm test
```

Build frontend for production:
```bash
cd frontend && npm run build
```

Lint frontend:
```bash
cd frontend && npm run lint
```

### Root Commands

Test all workspaces:
```bash
npm test
```

Test backend only via root:
```bash
npm run test:backend
```

Test frontend only via root:
```bash
npm run test:frontend
```

## Backend Architecture Conventions

- Routes must remain thin — no validation logic, no business logic, no direct state access inside route handlers.
- All input validation belongs in `backend/src/middleware/validate.js`. New field validators must be added to `validateTask` and applied as route middleware, never inline.
- All route responses must use `successResponse()` or `errorResponse()` from `backend/src/helpers/response.js`. Never use `res.json()` or `res.status().send()` directly.
- Do not modify `backend/src/middleware/errorHandler.js` for domain-specific cases. Throw an Error with a `.status` property from routes or services instead.
- All business logic belongs in `backend/src/services/taskService.js`.

## Frontend Architecture Conventions

- All API calls must go through `frontend/src/api/tasks.js`. Never call `fetch()` directly inside a component or hook.
- State management happens in custom hooks inside `frontend/src/hooks/`. Components receive data via props or by calling a hook — they do not manage API state directly.
- Use CSS Modules for all styling. Import as `styles` and reference as `styles.className`. No inline styles, no global CSS classes except in `index.css`.
- Components go in `frontend/src/components/`. One component per file. File name and component name must match and use PascalCase.
- All component files use the `.jsx` extension.
- Define PropTypes for every component prop. Treat PropTypes warnings as errors.

## Backend Testing Conventions

- Always run backend tests via `npm test` from the `backend/` directory — not `jest` directly. The npm script sets `NODE_ENV=test` and passes `--forceExit`.
- Seed test state using `resetTasks([...tasks])` — always clone the fixture array before passing it. Never mutate `backend/tests/fixtures/tasks.js` objects directly inside a test.
- `resetTasks()` is for tests only. Never import or call it from production code.
- Route integration tests go in `backend/tests/routes/`, service unit tests in `backend/tests/services/`.
- Cover: valid input (happy path), invalid input (400), and not-found (404).

## Frontend Testing Conventions

- Frontend tests use **Vitest**, not Jest. Use `vi.fn()` for mocks, not `jest.fn()`.
- Use React Testing Library (`@testing-library/react`). Assert user-visible behavior — avoid testing internal state or implementation details.
- Test files are colocated with components: `ComponentName.test.jsx` lives next to `ComponentName.jsx`.
- Run frontend tests with `cd frontend && npm test`.
- The global `vi` object is available without import (configured in `vite.config.js`).

## Backend Code Style

- Use CommonJS (`require`/`module.exports`) — the backend does not use ES modules.
- Keep route files focused on one resource per file.
- Use the existing error class pattern: throw `new Error('message')` with `.status = 4xx` attached.

## Frontend Code Style

- Use ES modules (`import`/`export`) — the frontend uses Vite with `"type": "module"`.
- Component names and file names must be PascalCase. Hook names must start with `use`.
- Never use inline styles. Always use CSS Modules.
- Do not import CSS files globally except `index.css` in `main.jsx`.

## Backend Security

- Never log credentials, tokens, or PII.
- Do not weaken validation to make tests pass.
- Do not add domain logic to `errorHandler.js` — use the `.status` pattern instead.

## Frontend Security

- Never expose API keys or secrets in frontend code.
- Never store sensitive data in localStorage.
- The Vite dev server proxies `/api/*` to `http://localhost:3000` — production deployments need a real reverse proxy configured separately.

## Backend Known Gotchas

- Running `jest` directly skips `NODE_ENV=test` — always use `npm test` or the npm scripts.
- `backend/tests/fixtures/tasks.js` is a shared module instance. Mutating it without cloning contaminates subsequent tests.
- `errorHandler.js` is the last middleware in `app.js`. Adding domain logic here breaks error handling for all routes.

## Frontend Known Gotchas

- The frontend test runner is **Vitest**, not Jest. Do not use `jest.fn()`, `jest.mock()`, or `jest.spyOn()` — use the `vi.*` equivalents.
- The Vite proxy rewrites `/api/tasks` to `/tasks` on `localhost:3000`. The backend must be running on port 3000 for the frontend dev server to work.
- CSS Module class names are locally scoped and hashed in production. Always import as `styles` from the `.module.css` file — never hardcode the class name string.
- PropTypes warnings appear only in development. Treat every PropTypes warning as a bug to fix, not a suggestion to ignore.
- Components must not call `fetch()` directly. If a component needs data, it must go through `src/api/tasks.js`.
