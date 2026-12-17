# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Beone BackOffice API — Express + TypeScript REST API (with a socket.io side channel) backed by Knex. Business domains live in `modules/`: `Base` (users, groups, permissions, auth, cache, interactive messages), `Biblioteca` (library: books, authors, categories, subscriptions, borrows, reserves, late fines) and `Cantina` (canteen: sales appointments, stock items, stock consumption). Code, identifiers and user-facing messages are a mix of English names and Portuguese text.

## Commands

- `npm start` — dev server via nodemon, which runs `tsx index.ts` (watches `.ts/.js`, ignores `Logs/`).
- `npm run build` — webpack bundle to `build/bundle.js` (production mode, `ts-loader`, node externals; path aliases resolved via `tsconfig-paths-webpack-plugin`).
- `npm test` — `jest -i`. Jest/ts-jest/supertest are installed, but there are currently **no test files** and no jest config. When `NODE_ENV=test`, env is loaded from `.env.test` instead of `.env`.
- No linter is configured. Type-check with `npx tsc --noEmit` (`strict` is on).

Environment: copy `exemple.env` to `.env` (PORT, SOCKETPORT, DB_CLIENT/HOST/LOGIN/PASSWORD/SCHEMA/PORT, JWT_SECRET). `pg`, `mysql` and `mysql2` drivers are all installed; `DB_CLIENT` picks the dialect.

## Path aliases

Defined in `tsconfig.json`: `root/*` → repo root, `_Base/*` → `modules/Base/*`. Imports use `root/Utils/...` and `root/modules/...`.

## Request pipeline

`index.ts` → `Utils/server.ts` (express.json, cors, `GET /`, `POST /logs`) → `modules/modules.ts`, which spreads each module's route array (`modules/<Module>/index.ts`). A new route file must be registered in its module's `index.ts` array; a new module must be added to `modules/modules.ts`.

Each route is: `route.<verb>(path, ...Schema.<action>, AsyncHandler(Controller.<action>, requireToken?))`.

- **`Utils/AsyncHandler.ts`**: wraps every controller. By default it enforces JWT auth through `Base_Users_controller.acessMiddleware`. That middleware reads the raw `Authorization` header (no `Bearer` prefix) and sets `res.locals.IdUser` and `res.locals.MessageKey` (from the `messagekey` header). Pass `false` as the second argument for public routes (e.g. login). It catches errors: an `APIError` (from `Utils/Logs.ts`) is returned as `res.status(error.status).json(error)`, and anything else becomes a 500. Route errors are logged when `constants.logs.routeErros` is true.
- **`Utils/joiController.ts`**: `validateBody/Params/Query(schema)` return middlewares (already wrapped in `AsyncHandler(..., false)`) that respond 406 on failure and replace `req.body/params/query` with the validated value. Schema classes expose arrays of these middlewares per action; an empty array means no validation.
- URL convention: params are embedded as `Name=:Name` segments, e.g. `/Biblioteca/Books/IdBook=:IdBook`, and paths are prefixed with the module name.

## Module structure (Route → Controller → Model → sections)

Each resource folder `modules/<Module>/routes/<Resource>/` contains:

- `<Resource>.route.ts` — exports `<Module>_<Resource>_route` (an `express()` sub-app).
- `<Resource>.schema.ts` — Joi validation, exported as singleton `<Module>_<Resource>_schema`.
- `<Resource>.controller.ts` — thin arrow-function handlers; exported singleton `<Module>_<Resource>_controller`.
- `<Resource>.model.ts` — `class class_<Module>_<Resource>_model extends BaseModel` plus singleton `<Module>_<Resource>_model`. Models hold a `BaseQuery` and must `.clone()` it per call. `update` sets `UpdatedDate`.
- `sections/<VERB>/*.ts` — business logic classes, one public `run(...)` each. Shared helpers go in `sections/utils.ts` or `sections/utils/`.

**Transactions:** `BaseModel` takes an optional Knex connection (`constructor(conn = KnexConnection)`). For writes, the controller opens `KnexConnection.transaction(tx => new Section(tx).run(...))`, and the section instantiates its own models with `new class_X_model(tx)`. Do not use the singleton models inside a transactional section, because they are bound to the global connection.

## Data layer

- `Utils/Connections/Knex/KnexConnection.ts` — the global Knex instance, plus `DBTypes`, which maps table names to row interfaces from `Utils/Database.ts`. A new table needs its interface in `Database.ts` **and** an entry in `DBTypes` before `joinActives` can target it.
- `Utils/Connections/Knex/AppKnex.ts` extends the Knex QueryBuilder with:
  - `.joinActives({ Table: { selfPath, destinyColumn?, tableName?, type?: "single"|"multi", append? } })` — awaits the query, then loads related rows in a second query and attaches them under the `Table` key. `multi` (the default) attaches an array and `single` attaches one object. This is the project's way of loading relations instead of SQL joins.
  - `.debugQuery()` — logs the SQL.
- Table and column names are PascalCase (`Books`, `IdBook`, `CreatedDate`).

## Cross-cutting infrastructure

- **Socket.io** (`Utils/Connections/Socket.ts`, `modules/Base/socket.ts`) listens on `SOCKETPORT`, separately from the HTTP port. It is used by the cache engine (`modules/Base/routes/Cache/sections/CacheEngine.ts`) to push cache values to rooms.
- **Interactive messages** (`modules/Base/routes/Utils/sections/MessageController.ts`): a section can call `messageController.sendMessage(text, actions, res.locals.MessageKey, "default")` mid-request. This pushes a prompt through the cache/socket to the client and **suspends the HTTP request** until the client answers via `POST /Base/Utils/Messages` (1-minute timeout → `APIError` 406). See `Cantina/.../SalesAppointments/sections/POST/create.ts` for usage.
- **Logs** (`Utils/Logs.ts`): winston with daily rotation into `Logs/` (gitignored). `APIError` is the standard way to return a handled error with a status.
- **Constants** (`Utils/constants.json`) are read at runtime by `Utils.getConstants()` (path relative to `process.cwd()`). Many entries are leftovers from another project (MES); the `logs` flags are the ones in use.

## Section class conventions

These come from the user's global rules and apply to everything under `sections/`:

- A section class has exactly one public method, `run(...)`. All other methods are private and are reached only through `run`.
- When a responsibility grows into its own sub-flow, it moves to a new section class in its own file, which the parent instantiates (`new X(tx).run(...)` when it needs the transaction). `sections/` folders may nest.
- The only exception is utility sections (`utils.ts`, `*Helper.ts`): every method is public, and the class is usually exported as a singleton.
