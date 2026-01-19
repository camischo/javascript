Purpose
-------
This repository is a collection of small example projects and learning exercises (Angular app, Node/DB APIs, React samples, static JavaScript/HTML demos). The instructions below give an AI coding agent the minimal, actionable context to be productive immediately.

Quick architecture (big picture)
-------------------------------
- Root contains multiple independent demos rather than a single monolithic app. Treat each top-level folder as a standalone example/project.
- Key projects:
  - `Angular/mi-app` — full Angular app (Angular v20) with SSR support (see `package.json`).
  - `ConexionesBD/*` — several Node.js API and DB demos (see `ConexionesBD/Api/index.js`, `ConexionesBD/MongoBD/index.js`).
  - `React/*` — small React apps under `React/` (each has its own README).
  - `JavaScript/` — static HTML/JS examples and `resources/` helper scripts (no build step).

Developer workflows & common commands
-----------------------------------
- Angular app (development):
  - cd into `Angular/mi-app`, run `npm install` then `npm start` (runs `ng serve`).
  - Build with `npm run build`. SSR is available via `npm run serve:ssr:mi-app` (see `package.json`).
- Node API examples:
  - For `ConexionesBD/Api`: `cd ConexionesBD/Api && npm install && node index.js` (server binds to port 3000 in code).
  - Many API examples don't include a `start` script; inspect `index.js` and run with `node`.
- Mongo demo:
  - `ConexionesBD/MongoBD/index.js` expects MongoDB at `mongodb://127.0.0.1:27017/mibase`. Start a local Mongo server before running.
- Static demos:
  - Open `*.html` files in a browser or serve them with a simple static server. No build step required.

Project-specific conventions & patterns
-------------------------------------
- Language and style:
  - Comments, filenames and variable names often use Spanish — search terms should include Spanish keywords (e.g., "clientes", "conexion").
  - Node examples use CommonJS (`require`) and simple `express` servers; Angular uses TypeScript and Angular CLI.
- Ports & integration conventions:
  - Backend examples default to port `3000` (see many fetch calls to `http://localhost:3000/*`).
  - WebSocket chat example connects to `ws://localhost:8080` (`JavaScript/resources/Chat.js`).
  - Frontend examples under `Seguridad/` and others call `http://localhost:3000/...` — maintain these endpoints when modifying APIs.

Integration points & external dependencies
----------------------------------------
- Check each project's `package.json` for dependencies before running. Examples:
  - `Angular/mi-app/package.json` — Angular v20, `ng` scripts.
  - `ConexionesBD/Api/package.json` — `express`, `mongodb` (no `start` script).
- External services required to run demos:
  - MongoDB running locally for `ConexionesBD/MongoBD` and any example using `mongodb`.
  - No cloud infra is required by default; many demos assume local services.

What to change and where
------------------------
- When editing backend endpoints, update example fetch clients under `Seguridad/OriginalDelCurso/*` and other `*.js` files referencing `localhost:3000`.
- To add run scripts, modify the appropriate `package.json` under the project folder (do not add a single root-level script; projects are independent).

Notes for the AI agent
----------------------
- Prefer minimal, focused edits: these are educational examples—avoid large refactors unless asked.
- When proposing commands, always reference the project folder (e.g., `cd Angular/mi-app`).
- Preserve Spanish identifiers and comments unless the user asks for translation.
- If a task requires running services (Mongo, backend), warn the user that those services must be started locally and reference the exact file (e.g., `ConexionesBD/MongoBD/index.js`).

Files to inspect first (examples)
--------------------------------
- `Angular/mi-app/package.json` — CLI scripts and Angular version.
- `ConexionesBD/Api/index.js` — a small Express API listening on port 3000.
- `ConexionesBD/MongoBD/index.js` — Mongo usage and `mongodb://127.0.0.1:27017/mibase` string.
- `JavaScript/resources/Chat.js` — WebSocket endpoint (`ws://localhost:8080`).

If anything here is unclear or you'd like additional details (test commands, preferred code style, or CI), tell me which project to focus on and I'll iterate.
