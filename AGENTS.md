# Project guidance

Haven Property Portal is a React and Vite web app with an Express, SQLite and Prisma API. Read `README.md` and `SPEC.md` for product context and setup. `Mobile/` is reserved for future work.

## Working in this repository

- Inspect nearby code and follow existing conventions. Keep changes focused and preserve unrelated user edits.
- Use Node.js 22.18 or newer. Install dependencies separately with `npm ci --prefix frontend` and `npm ci --prefix backend` when needed.
- Run the web app with `npm run dev --prefix frontend` and the local demo API with `npm run dev --prefix backend`. Vite proxies `/api` to port 3001.
- Keep generated output, local databases and dependency directories out of source changes.

## React and frontend practices

- Use functional components and hooks. Keep components focused, and extract reusable UI or logic when it improves clarity.
- Keep rendering pure. Derive values from props and state during rendering where possible. Use effects to synchronize with external systems, with complete dependencies and cleanup for subscriptions or pending work.
- Call hooks at the top level of components or custom hooks. Update state immutably and use functional updates when the next value depends on the previous value.
- Keep state close to where it is used. Lift shared state to the nearest common owner and use context for genuinely shared concerns such as language.
- Use stable IDs for list keys. Avoid unnecessary memoization and introduce it when there is a clear benefit.
- Prefer semantic HTML, labeled controls, keyboard access, visible focus and appropriate accessible names. Account for loading, empty and error states where relevant.
- Reuse existing components in `frontend/src/components/ui`, Lucide icons and the Tailwind CSS 4 theme. Preserve responsive layouts and both color themes.
- Route user-facing interface text through `useLanguage().t` where appropriate. Update `frontend/src/locales/my.json` for Burmese translations and preserve placeholders. Keep custom user content as entered.
- Keep API calls and state ownership clear. Preserve the existing local demo fallback and URL-backed search behavior when changing related flows.

## Verification

- Add or update focused tests for changed behavior. Existing tests use the Node.js test runner in each package's `test/` directory.
- Run `npm run build --prefix frontend` and `npm test --prefix frontend` for frontend changes. Run `npm test --prefix backend` for API changes.
- Backend integration tests require the local database setup described in `README.md`. Check the setup before running database-changing commands.
- For UI changes, check the affected flow at narrow and wide widths, including keyboard interaction and relevant language and theme variants. Report any checks you could not run.
