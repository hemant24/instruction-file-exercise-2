# Exercise 2 — Progressive Disclosure with a Monorepo

## What you will learn

- Why a single bloated `CLAUDE.md` at the repo root is a problem in a monorepo
- How to apply progressive disclosure: split context across root, `backend/CLAUDE.md`, and `frontend/CLAUDE.md`
- How multi-directory loading works — Claude loads files from the current working directory upward
- How to use `/memory` to verify exactly which files are loaded in each context
- The difference between shared baseline context and workspace-specific rules

---

## The Application

A full-stack Task Manager monorepo using npm workspaces:

| Workspace | Stack |
|---|---|
| `backend/` | Node.js, Express, Jest, Supertest |
| `frontend/` | React 18, Vite, Vitest, CSS Modules |

**Backend endpoints:**

| Method | Path | Description |
|---|---|---|
| GET | `/tasks` | List all tasks (`?completed=true/false`) |
| GET | `/tasks/:id` | Get a single task |
| POST | `/tasks` | Create a task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

**Frontend:** React SPA that connects to the backend via a Vite proxy (`/api/*` → `http://localhost:3000`).

---

## Setup

```bash
# From problem/
npm install
npm test          # runs both backend and frontend tests
```

To run servers:
```bash
# Terminal 1
npm run dev:backend

# Terminal 2
npm run dev:frontend   # open http://localhost:5173
```

---

## The Problem

The `problem/` directory contains a single root `CLAUDE.md` with everything in it — backend rules, frontend rules, both test frameworks, all commands, all gotchas — mixed together in one 250-line file.

When Claude works in `backend/`, it loads frontend-specific rules it does not need. When Claude works in `frontend/`, it loads backend middleware rules that do not apply. The noise reduces how precisely Claude follows the rules that actually matter.

---

## The Exercise

### Step 1 — Experience the problem

Open a Claude Code session from `problem/`. Run `/memory` and note how many lines of instruction are loaded.

Give Claude this backend task from the repo root:

> Add a `note` field to tasks — optional string, maximum 200 characters. Validate length in the appropriate place. Store and return it in all task responses. Add tests.

Observe whether Claude correctly uses backend-only patterns or gets confused by frontend context being loaded simultaneously.

### Step 2 — Plan the split

Read the root `CLAUDE.md` carefully. Categorise every section:

- **Root only** — applies to both workspaces (shared commands, monorepo structure, cross-workspace principles)
- **Backend only** — Express conventions, Jest, fixture cloning, response helpers
- **Frontend only** — React conventions, Vitest, CSS Modules, API module rules

### Step 3 — Create the three files

Create these files inside `problem/`:

```text
CLAUDE.md              ← rewrite to shared baseline only (~40 lines)
backend/CLAUDE.md      ← backend-specific rules only (~80 lines)
frontend/CLAUDE.md     ← frontend-specific rules only (~80 lines)
```

Rules:
- The root file must not contain anything that only applies to one workspace
- Subdirectory files must not repeat what the root already says
- Each file should pass the test: "If I remove this line, will Claude make a mistake in this directory?"

### Step 4 — Verify with /memory

Start a new Claude session from `problem/backend/`:
```bash
cd problem/backend
claude
```

Run `/memory` inside the session. Confirm:
- Root `CLAUDE.md` is loaded
- `backend/CLAUDE.md` is loaded
- `frontend/CLAUDE.md` is **not** loaded

Start a second Claude session from `problem/frontend/` and confirm the reverse.

### Step 5 — Re-run the tasks

With the split in place, repeat the backend task from Step 1 from the `backend/` directory. Then give Claude this frontend task from `frontend/`:

> Add a status badge to `TaskItem` that displays "Done" (green) or "Pending" (grey) based on the `completed` field. Use CSS Modules.

Verify Claude follows the right conventions for each workspace without mixing them up.

### Step 6 — Compare

Check your solution against `../solution/` — three files with roughly 40 / 80 / 80 lines respectively.

---

## Gotchas

<details>
<summary>Gotcha 1 — Claude loads files by walking up from where it is invoked</summary>

If you run Claude from `problem/` (the root), it does not automatically load `backend/CLAUDE.md` or `frontend/CLAUDE.md` — those are subdirectory files and are loaded only when Claude reads files inside those directories.

If you run Claude from `problem/backend/`, it loads:
1. `problem/CLAUDE.md` (walks up)
2. `problem/backend/CLAUDE.md` (current directory)

It does NOT load `problem/frontend/CLAUDE.md`.

This is why where you invoke Claude from matters. Always invoke from the workspace you are working in.

</details>

<details>
<summary>Gotcha 2 — The root file should contain almost nothing workspace-specific</summary>

A common mistake is moving most content to subdirectory files but leaving workspace-specific lines in the root "just in case." Those lines then load in every context, which defeats the purpose.

The root file should answer only: what is this project, how are the workspaces structured, and what root-level commands exist?

</details>

<details>
<summary>Gotcha 3 — Subdirectory files should not repeat the root</summary>

The opposite mistake: copying the project overview and repository map into both `backend/CLAUDE.md` and `frontend/CLAUDE.md`. This creates three places to update when anything changes — and they will drift.

If information is already in the root `CLAUDE.md`, do not repeat it below.

</details>

<details>
<summary>Gotcha 4 — Frontend uses Vitest, backend uses Jest — they must not be mixed</summary>

The bloated root file lists both test frameworks together. After the split, `backend/CLAUDE.md` should mention only Jest (`jest.fn()`, `NODE_ENV=test`), and `frontend/CLAUDE.md` should mention only Vitest (`vi.fn()`, `vitest run`).

Claude will use whichever test framework it reads about last. Keeping them separated prevents cross-contamination.

</details>

<details>
<summary>Gotcha 5 — /memory shows what is actually loaded, not what you think is loaded</summary>

After creating the three files, always run `/memory` to verify the split worked. A missing file (wrong path, wrong name, wrong directory) will not produce an error — Claude simply will not have that context. `/memory` is the only way to confirm.

</details>

---

## Solution

The reference split is in `../solution/` — three files:
- `solution/CLAUDE.md` (~40 lines, shared baseline)
- `solution/backend/CLAUDE.md` (~80 lines, backend only)
- `solution/frontend/CLAUDE.md` (~80 lines, frontend only)

Only check after making your own attempt.
