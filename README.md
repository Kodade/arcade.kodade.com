# Ködade Arcade

Browse eleven independent games, find playable web builds and discover desktop releases.

**Static catalog** · TypeScript · Vite · Static HTML · [MIT](LICENSE)

> **Development status — M0**
> The catalog and automated checks are ready. The features below describe upcoming milestones. There is no published build yet.

A visitor should be able to find a game, tell whether it runs in a browser or on a desktop and reach the right destination without guessing which builds exist.

## How the lobby works

1. Browse eleven cabinets with titles, a short hook and platform labels.
2. Open a verified browser game or find a published desktop build. A game under construction links to its repository.
3. Return to recent games and inspect local records where supported.

## Navigation

Let each game keep its own identity inside a consistent cabinet. Keep the entire catalog usable without animation or sound.

**Inputs** — Use Tab, Enter and Escape alongside pointer and touch. Preserve focus and scroll position on return.

## Run the scaffold

Use Node.js 24 LTS and npm. Open the local URL printed by Vite. From the repository root run

```sh
npm ci
npm run dev
# In another terminal
scripts/accept.sh
```

`npm test` runs Node tests, `npm run lint` checks types and `npm run build` writes static files to `dist/`. Use `npm run preview` to inspect that build.

## First cabinet view

Render eleven accessible illustrated cabinets from the catalog. Show browser, desktop and development labels and restore focus after closing details.

## Roadmap

- **M1** · Cabinet floor
- **M2** · Play and download
- **M3** · Local arcade
- **M4** · Opening night

See the [build plan](docs/PLAN.md) for dependencies, the [issue tracker](https://github.com/Kodade/arcade.kodade.com/issues) for active work and the [orchestrator handoff](docs/HANDOFF.md) to start development.

## Technical direction

Keep one typed catalog keyed by stable repository slug. Store only verified destinations. Subdomains have separate browser storage. Link to each game for its scores unless it supplies an explicit local export. No accounts, scraping or shared backend.

Planned browser home — `arcade.kodade.com`. Serve a static build and cache the catalog for offline browsing. Keep preferences and records on the player's device. No accounts, telemetry or backend. Bundle runtime resources locally.

## Contributing and license

Read [AGENTS.md](AGENTS.md) for the project layout and checks. Include a repeatable test and describe the walkthrough in each catalog PR.

Original project code and assets use the [MIT license](LICENSE). Use original designs, sounds and names. Document imported material, sources and redistribution terms in [credits](CREDITS.md).
