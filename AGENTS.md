# Ködade Arcade

Browse eleven independent games, find playable web builds and discover desktop releases. The root page serves the Game Room. Start with [the handoff](docs/HANDOFF.md) and verify the [milestone plan](docs/PLAN.md) against current issues and source.

## Local workflow

Use Node.js 24 LTS and npm. Open the local URL printed by Vite.

```sh
npm ci
npx playwright install chromium --only-shell
npm run dev
# In another terminal
scripts/accept.sh
```

`npm test` runs Node tests, `npm run lint` checks types and `npm run build` writes static files to `dist/`. Use `npm run preview` to inspect that build.

## Architecture

Follow the approved [Game Room design](DESIGN.md). Preview `/assets/brand/lobby.html` on the Vite dev server. Keep the typed catalog as the source of truth when bringing the design into the production page.

`index.html` hosts the page. `src/main.ts` owns rendering. Keep rules in `src/catalog/` with no DOM dependency. Use `tests/` for repeatable input traces.

Keep one typed catalog keyed by stable repository slug. Store only verified destinations. Subdomains have separate browser storage. Link to each game for its scores unless it supplies an explicit local export. No accounts, scraping or shared backend.

## Review

- Check all eleven entries, missing thumbnails, keyboard traversal and narrow screens. A missing build must never display a Play or Download action.
- Extend `scripts/accept.sh` as behavior lands. Keep checks reproducible on a clean clone.
- Record actual devices, resolution, performance and walkthrough observations separately from automated results.
- Preserve local-only storage and MIT distribution. Keep runtime assets local and record their provenance.
- Work in this repository alone. Keep credentials, signing, hosting and releases out of catalog changes.
