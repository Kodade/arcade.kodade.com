![Ködade Arcade · Five woodgrain cabinets under amber lights](assets/brand/repo-header.png)

# Ködade Arcade

Browse eleven independent games, find playable web builds and discover desktop releases.

**Static catalog** · TypeScript · Vite · Static HTML · [MIT](LICENSE)

> **Development status — M4**
> The cabinet floor is ready. Four games run in the browser. Mud County has three desktop builds. Rebound Reactor offers a self-hosted ZIP that requires a local web server. Five cabinets link only to source.

A visitor should be able to find a game, tell whether it runs in a browser or on a desktop and reach the right destination without guessing which builds exist.

## How the lobby works

1. Browse eleven cabinets with titles, a short hook and platform labels.
2. Open a verified browser game or find a published desktop build. A game under construction links to its repository.
3. After following a Play or Download link, return to the lobby to see up to four recent games. Clear history removes only the lobby list. Open each game to check its own records.

## Navigation

Let each game keep its own identity inside a consistent cabinet. Keep the entire catalog usable without animation or sound.

**Inputs** — Use Tab, Enter and Escape alongside pointer and touch. Preserve focus and scroll position on return.

## Run the arcade

Use Node.js 24 LTS and npm. Open the local URL printed by Vite. From the repository root run

```sh
npm ci
npx playwright install chromium --only-shell
npm run dev
# In another terminal
scripts/accept.sh
```

`npm test` runs Node tests, `npm run lint` checks types and `npm run build` writes static files to `dist/`. Use `npm run preview` to inspect that build.

## Game Room preview

With the dev server running, open `/assets/brand/lobby.html` on the URL printed by Vite. Browse all eleven cabinets, filter by platform or try **Surprise me**. Open a game and press Escape to return to the same spot.

This is the approved design reference for [M1](https://github.com/Kodade/arcade.kodade.com/issues/1). The production page uses the same artwork and catalog. The study shows the original source-only state. Visit the root page for current availability.

[Design guide](DESIGN.md) · [Full floor](assets/brand/lobby-full.webp) · [Phone layout](assets/brand/lobby-mobile.webp) · [Game details](assets/brand/lobby-modal.webp) · [Sharing image](public/kodade-arcade-social.png)

## Roadmap

- [x] **M1** · Cabinet floor
- [x] **M2** · Play and download
- [x] **M3** · Local arcade
- [x] **M4** · Opening night

See the [build plan](docs/PLAN.md) for dependencies, the [issue tracker](https://github.com/Kodade/arcade.kodade.com/issues) for active work and the [orchestrator handoff](docs/HANDOFF.md) for project context.

## Technical direction

Keep one typed catalog keyed by stable repository slug. Store only verified destinations. Subdomains have separate browser storage. Link to each game for its scores unless it supplies an explicit local export. No accounts, scraping or shared backend.

Planned browser home — `arcade.kodade.com`. The production build caches the catalog for offline browsing after the first successful online visit. External destinations require connectivity. See [verification](docs/QA.md) and [deployment notes](docs/DEPLOYMENT.md). Keep preferences and records on the player's device. No accounts, telemetry or backend. Bundle runtime resources locally.

## Contributing and license

Read [AGENTS.md](AGENTS.md) for the project layout and checks. Include a repeatable test and describe the walkthrough in each catalog PR.

Original project code and assets use the [MIT license](LICENSE). Use original designs, sounds and names. Document imported material, sources and redistribution terms in [credits](CREDITS.md).
