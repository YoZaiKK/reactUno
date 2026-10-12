# First Steps

A React and TypeScript learning project built with Vite. It demonstrates JSX, component props, local state, CSS Modules, API requests, and testing with Vitest and React Testing Library.

## Getting started

Install Node.js and npm using a Node.js version compatible with the Vite version declared in `package.json`. From the project directory, run:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. `src/main.tsx` renders both `FirstStepsApp` and `MyAwesomeApp` inside React's `StrictMode`.

## Features

- **Shopping cart:** Super Smash, Nintendo Switch, and Terraria start with quantities of 0, 2, and 3. Each counter has independent increment and decrement buttons. Quantities can currently go below zero.
- **JSX examples:** displays a name, favorite games, and object values with inline styles.
- **FastAPI demo:** fetches data from a separate local backend when you click **Fetch Data** and displays the JSON response.

### Local API

The API demo expects a backend at `http://localhost:8000`. This repository contains only the frontend; a FastAPI server is not included.

`src/fastAPI.service.ts` sends:

```text
GET http://localhost:8000/items/{item}?q={query}
```

Enter a numeric value such as `1` before clicking **Fetch Data**. The input is parsed as an integer for the item path and also sent as the `q` query parameter. Non-numeric input produces `NaN` in the item path.

The backend must return JSON and allow the frontend's origin through CORS. Edit `src/fastAPI.service.ts` to change the backend address. Request errors are not currently handled in the UI. The cart and JSX examples work without the backend.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Run TypeScript checks and build into `dist/`. |
| `npm run preview` | Serve the production build locally after building. |
| `npm run lint` | Run ESLint. |
| `npm test` | Run Vitest in watch mode during local development. |
| `npm test -- --run` | Run tests once. |
| `npm run test:ui` | Open the Vitest UI; requires `@vitest/ui`. |
| `npm run coverage` | Run tests with coverage; requires a provider such as `@vitest/coverage-v8`. |

The UI and coverage packages are not currently declared in `package.json`. Install versions matching the installed Vitest version to use those commands.

## Project structure

```text
src/
  main.tsx                        Application entry point
  FilrstStepsApp.tsx               Shopping cart example (filename as stored)
  MyAwesomeApp.tsx                 JSX and API examples
  fastAPI.service.ts              API request helper
  shopping-cart/
    itemCounter.tsx               Stateful quantity counter
    ItemCounter.module.css        Counter styles
    itemCounter.test.tsx          Counter rendering tests
  helpers/
    math.helper.ts                Arithmetic helpers
    math.helper.test.ts           Arithmetic tests
  MyAwesomeApp.test.tsx            Component rendering smoke test
  App.tsx                         Earlier example, not rendered by main.tsx
vite.config.ts                    React plugin and Vitest configuration
eslint.config.js                  ESLint configuration
```

Tests use `jsdom`, configured in `vite.config.ts`. Existing tests cover arithmetic helpers and basic component rendering; counter interactions and API requests do not yet have tests.
