# Lobby walkthrough

Run `scripts/accept.sh` after the setup in README, then `npm run preview`. Use the printed URL.

1. Tab past the skip link, three platform choices and Surprise me. Open each cabinet with Enter. Check the title, hook and repository, then Escape. Focus and scroll should return to the cabinet.
2. Filter to Desktop (four), then Browser (seven). Pick twice. Both picks should match the filter and differ. Try the close button and backdrop.
3. Block a cabinet's SVG and WebP and reload at phone width. Check the title, joystick fallback and details.

## Evidence

On December 19, 2026, Node 24 and Playwright Chromium passed these production checks at 1440 × 900 and with touch emulation at 320 × 568. Visual inspection at 390 × 844 showed two columns, stacked captions and a single row of controls. Physical touch devices and screen reader speech remain unverified.

## Build verification · December 19, 2026

Chromium loaded the game interfaces at heist, bankshot, echo and rails under kodade.com (HTTPS 200, matching titles and canvases). Local DNS failed, so the browser used a temporary resolver override to the public DNS address with normal TLS verification. No system settings changed. Recheck these sites before editing the links.

GitHub release metadata and HTTP HEAD confirmed the three Mud County v0.1.0 platform archives and Rebound Reactor v0.6.0 web ZIP. The latter needs a local server. We did not install or play through these archives. Other games had no verified destinations.

Open each cabinet and compare the actions with the catalog. Follow Play and use Back. The automated return test uses a simulated game response. Source remains available even without a build.

## Local history

Follow a Play link, use Back, reload, reopen the recent title and clear history. Repeat with storage blocked. Chromium passed navigation with storage disabled and verified persistence and clearing with storage enabled. Node tests cover corrupt and older data, deduplication and the four-game limit.

The games have no verified score deep links. Play opens the game that owns those records. The lobby never reads other origins or assumes that a download was played.

## Offline and layout · December 19, 2026

The Node 24 production gate installed the worker in Chromium, disconnected the context and reloaded with eleven illustrated cabinets. At 320, 375, 420, 665, 666, 815, 816, 1120, 1121 and 1440 CSS pixels the column counts matched the design with no horizontal page overflow. Reduced motion disabled the focused cabinet lift and transition. At 667 × 375 the close control remained available after scrolling to the last link.

Visual review of the 1366 × 768 floor showed four columns and a left-aligned final row. At 320 × 568 the Mud County dialog required vertical scrolling for all three downloads. No physical device, screen reader, frame pacing or native installer checks were run.

Run the production preview once online, wait for the worker to activate, switch the browser offline and reload. Confirm filtering and details still work with local art. External links require a connection. The build caps each cached asset at 256 KiB and the offline set including worker at 1.5 MiB, leaving room above the measured 1,204,243 bytes.
