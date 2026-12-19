# Ködade Arcade build plan

[Lobby overview](../README.md) · [Milestones](https://github.com/Kodade/arcade.kodade.com/milestones) · [Contributor guide](../AGENTS.md)

## First decision to test

A visitor should be able to find a game, tell whether it runs in a browser or on a desktop and reach the right destination without guessing which builds exist.

The implemented **cabinet floor** is the starting point. Follow the approved [Game Room design](../DESIGN.md) and [interactive reference](../assets/brand/lobby.html). Render eleven accessible illustrated cabinets from the catalog. Show browser, desktop and development labels and restore focus after closing details. Keep a readable fallback if artwork fails. Collect a reproducible walkthrough before adding content.

## Delivery order

| ID | Deliverable | Depends on | Done when |
| --- | --- | --- | --- |
| M0 | Scaffold and acceptance checks | — | Run scripts/accept.sh and open the starter preview from a clean checkout. |
| M1 ✓ | Cabinet floor | M0 | Render eleven accessible illustrated cabinets from the catalog. Show browser, desktop and development labels and restore focus after closing details. |
| M2 ✓ | Play and download | M1 | Support verified web and platform-specific release links. Test unavailable builds, broken artwork and a return to the lobby. |
| M3 ✓ | Local arcade | M2 | Remember recent games on this device and link to game-local scores. Verify storage-disabled operation and clearing local history. |
| M4 ✓ | Opening night | M3 | Check mobile and desktop navigation, reduced motion, offline catalog fallback and asset budgets. Document deployment separately. |

Use one issue and PR per catalog milestone. Parallelize independent work inside a milestone after agreeing on shared data and ownership. Update the checklist and README as features ship.

## Implementation

TypeScript · Vite · Static HTML

`index.html` hosts the page. `src/main.ts` owns rendering. Keep rules in `src/catalog/` with no DOM dependency. Use `tests/` for repeatable input traces.

Keep one typed catalog keyed by stable repository slug. Store only verified destinations. Subdomains have separate browser storage. Link to each game for its scores unless it supplies an explicit local export. No accounts, scraping or shared backend.

Version local preferences. Verify empty, corrupt and older saves without overwriting recoverable data. Restore keyboard focus after closing details. Use original assets and maintain [credits](../CREDITS.md).

## Acceptance

Run `scripts/accept.sh` in CI and locally. M0 checks project integrity. Expand coverage alongside each feature.

**M1 regression cases** — Check all eleven entries, missing thumbnails, keyboard traversal and narrow screens. A missing build must never display a Play or Download action.

**Walkthrough** — Use Tab, Enter and Escape alongside pointer and touch. Preserve focus and scroll position on return. Try keyboard navigation, back, reload and a missing link. Record focus order, link destinations and steps to reproduce any failure. Check frame pacing on real hardware before expanding visual effects.

Planned browser home — `arcade.kodade.com`. Serve a static build and cache the catalog for offline browsing. Release packaging, public deployment and DNS are separate decisions.
