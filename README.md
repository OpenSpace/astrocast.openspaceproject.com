# Astrocast

Astrocast extends [OpenSpace](https://www.openspaceproject.com) with a web frontend for discovering, creating, and joining shared sessions. A backend server (the "Wormhole") relays data between the OpenSpace instances of a session and exposes the HTTP API the frontend talks to.

This repository is a monorepo containing the frontend, the backend, and the code they share:

| Package | Description | Docs |
| --------- | ------------- | ------ |
| [`frontend/`](frontend/) | The Astrocast web app | [frontend/README.md](frontend/README.md) |
| [`backend/`](backend/) | The Wormhole backend server | [backend/README.md](backend/README.md) |
| [`commons/`](commons/) | Types and utilities shared between the frontend and backend | — |

## Getting Started

### Prerequisites

  - [Node.js and npm](https://nodejs.org) (v24 or newer)

### Installation

1. Clone the [Astrocast repository](https://github.com/OpenSpace/astrocast.openspaceproject.com)
1. Install dependencies from the repository root:
   ```sh
   npm install
   ```
1. Copy `.env-sample` to `.env` in `backend/` and `frontend/` and fill in the values (see [backend environment variables](backend/README.md#environment-variables) and [frontend environment variables](frontend/README.md#environment-variables))

### Running

| Command | Description |
| --------- | ------------- |
| `npm run dev` | Start the backend and the frontend with hot reload (development) |
| `npm run build` | Build `commons`, the backend, and the frontend for production |
| `npm run preview` | Run the compiled backend and preview the production frontend build |
| `npm run lint` | Check formatting (Prettier) and linting (ESLint) in all packages |
| `npm run lint-fix` | Auto-fix formatting and lint issues in all packages |
| `npm run typecheck` | Check TypeScript types correctness |
| `npm run check-npm-packages` | Check all npm packages in the workspace gets a list of available upgrades to do |
| `npm run update-npm-packages` | Updates all npm packages in the workspace interactivly. Select which packages to upgrade with space, those that are (*) will be updated |


Individual packages can also be run directly, e.g. `npm run dev -w backend`.

## License

MIT — see [LICENSE](LICENSE).

