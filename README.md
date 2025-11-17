# My Agency UI

A React + TypeScript single page app for planning and tracking MetLife agency activities. The UI is split into pages (income plan, project 100, status, personal details, etc.) with shared components (header, cards, alerts, tables) styled with modular SCSS.

## Project structure

```
src/
  components/common/*   // reusable UI (Alert, HeaderBar, Table, etc.)
  pages/*               // routed screens
  routes/AppRoutes.tsx  // central route definitions
  styles/*              // global.scss + variables/mixins
```

## Scripts

| Command                        | Description                             |
| ------------------------------ | --------------------------------------- |
| `npm start`                    | Run dev server on http://localhost:3000 |
| `npm run build`                | Production build in `build/`            |
| `npm test -- --watchAll=false` | Execute Jest suites once                |
| `npm run type-check`           | Standalone TypeScript check             |
| `npm run lint`                 | ESLint (fails on warnings)              |
| `npm run format`               | Prettier across repo                    |

## Styling

- `src/styles/global.scss` bootstraps Bootstrap 5, resets and theme helpers.
- Component/page styles import shared tokens via `@use '../../styles/_variables'`.
- Prefer BEM-ish class names (`.header-bar__nav`, `.alert__inner`) and avoid global overrides.

## Routing

`AppRoutes.tsx` houses all route mappings. Each page owns its own header/footer usage, while `App.tsx` handles the app shell layout. The router is configured once in `index.tsx` (wrapping `<App />`) and uses RRv6 future flags to keep console noise down.

## Testing

- Unit tests live next to their components (e.g. `components/common/Table/__test__`).
- Use React Testing Library `screen` queries and avoid DOM traversal when possible.
- Run `npm test -- --watchAll=false` in CI to keep runs deterministic.

## Linting & Formatting

- ESLint config extends CRA defaults plus Prettier integration (`.eslintrc.json`).
- Warnings fail the `npm run lint` target to keep the codebase clean.
- Prettier rules live in `.prettierrc`. Use `npm run format` before committing.

## Type Safety Tips

- Base URL for imports is `src`, so prefer `import Header from 'components/common/HeaderBar/HeaderBar';`.
- Component props should be typed explicitly; avoid `any`.
- Utility code should live inside `src/utils` (create as needed) to keep pages/components lean.

## Misc

- Jest is configured via `jest.config.js` to consume `setup-tests.ts`.
- Global DOM typings come from `src/react-app-env.d.ts`.
- When adding new shared SCSS, register variables/mixins in `src/styles` so other modules can `@use` them.
