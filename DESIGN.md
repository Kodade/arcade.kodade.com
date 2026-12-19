# Ködade Arcade

![Ködade Arcade lettering on a wood-paneled wall beside five coin-operated games.](assets/brand/repo-header.png)

**Game Room** · A Saturday afternoon in the early 1980s. Amber lights hang over a row of wooden cabinets. A quarter waits on the nearest control deck. Let players see each game’s own artwork, check its platform and find out what they can do next.

## Walk the floor

Run `npm ci` and `npm run dev` in the project root. Open `/assets/brand/lobby.html` on the printed local URL. This [design study](assets/brand/lobby.html) imports the [typed catalog](src/catalog/games.ts). The root page serves the production lobby. The [build plan](docs/PLAN.md) defines the production milestones.

[Full floor](assets/brand/lobby-full.webp) · [Phone](assets/brand/lobby-mobile.webp) · [Cabinet details](assets/brand/lobby-modal.webp)

![The arcade floor shows all eleven cabinets with platform and availability labels.](assets/brand/lobby-full.webp)

### First visit

1. Start with **All games** in catalog order. The collection has seven browser targets and four desktop targets. Compute the counts from the catalog. A target describes where a game is intended to run.
2. Choose **Browser** or **Desktop** to narrow the floor. Keep the same tab order and announce the new count. The proposed **Surprise me** button opens a random cabinet within that selection. Avoid the previous pick if another choice exists. Never start a game or visit an external site on a random pick.
3. Open a cabinet to see the full illustration, platform, availability, title, one short hook and a destination. All entries in the study use **In development** and **View on GitHub**. No game has a verified launch URL in the current catalog.
4. Close with the visible ×, Escape or a click outside. Restore focus to the triggering cabinet or the dice button. Keep the filter and scroll position.

### Availability rules

| Catalog evidence | Cabinet | Detail action |
| --- | --- | --- |
| Source repository only | Target platform and **In development** | **View on GitHub** |
| Tested browser build | **Browser** and **Available** | **Play in browser** links to the verified destination |
| Published desktop build | **Desktop** and available platforms | Name the operating system and version beside each verified file |
| Missing or withdrawn build | Remove unavailable actions | Keep the repository reachable |

Only the first row appears in this study. Add destinations individually during M2. A planned subdomain, milestone or passing CI job cannot establish a playable build. Keep a single typed record per stable slug. Move the study's short descriptions into the catalog when implementing M1. Keep destination checks separate from visual presentation.

## Visual system

### The sign

Use the [wordmark](public/wordmark.svg) as a single unit. Keep the square umlaut, cream faces, slight forward lean and stepped painted shadows together. The gold, orange and brick stripes beside KÖDADE repeat along the cabinet trim. Leave at least one letter stem of clear space. Use the round [joystick badge](public/icons/mark.svg) for square placements and compact navigation.

Place the lettering over the dark paneling at the left of the [game room](public/game-room.webp). Keep the racing and rocket marquees in view on the right. Let the artwork fade down into a subdued carpet pattern. The brightest areas belong to the screens and backlit marquees. Use flat paint for the sign and trim. Keep navigation below the illustration.

| Color | Hex | Role |
| --- | --- | --- |
| Black coffee | `#1B1510` | Cabinet shadows, dark text on gold |
| Carpet | `#181411` | Floor and bottom of illustration |
| Walnut | `#3B271C` | Woodwork and secondary controls |
| Cream | `#F9E6BD` | Lettering, headings and primary copy |
| Harvest gold | `#E9AE46` | Selected filter, focus ring, status lamp and main action |
| Pumpkin | `#DA692B` | Middle stripe |
| Brick red | `#AE3820` | Bottom stripe and deep painted shadow |
| Sand | `#CAB294` | Counts and secondary details |
| Parchment | `#DFCCAF` | Captions and platform names |

Use **Barlow** 700 for headings and controls, 500–600 for labels and **IBM Plex Mono** 600 for counts. Fall back to Arial or system-ui and ui-monospace. Reserve the custom lettering for the sign. Use live text at 16–17 px for descriptions, 13–16 px for controls, 13–15 px for captions and 26–37 px for dialog titles. Allow wrapping and browser zoom. If font files are bundled later, include their licenses and keep them local.

### Cabinets

Each cabinet is one button. The marquee, screen, joystick and two keys belong to the same target. Keep the illustrated controls decorative and give the whole button an accessible name containing title, platform and availability.

- **Marquee.** Center the original SVG between two sets of three painted stripes. Preserve the lettering’s aspect ratio and silhouette. Use the game title as live text if its wordmark fails.
- **Screen.** Show the local WebP behind a rounded dark bezel. Favor the subject on the right. Preserve the helicopter tail on Gulf Rescue. Apply a light sepia wash and lower saturation on the floor with CSS. Keep the scan lines inside the glass. Show the full-color painting in the dialog. A missing painting gets the arcade joystick and a readable title.
- **Control deck.** A red ball top sits on the left. Speaker slots sit in the center. Repeat the three stripes alongside the stick. Put a gold button and a red button on the right. Keep the lower caption free of scan lines and reflections.
- **Status.** Pair the platform symbol with its name. Pair the availability lamp with words. Keep the typography and placement consistent across the collection.

### Layout and controls

Constrain the floor to 1296 px. At desktop widths, set the header height to `clamp(265px, 30vw, 470px)` and the sign width to 32% of the inner container. At 665 px and below use a 43vw header with the sign at 35%. Use four cabinets per row above 1120 px, three through 816 px and two below that. Leave 26 px between desktop cabinets and 14 px on phones. Keep the final row left-aligned. On small screens let platform and availability stack. The dice retains its accessible name when the text is hidden.

Use a skip link and native buttons. Tab follows the displayed order. Enter or Space activates the focused choice. Filter buttons expose their selected state. Keep targets at least 44 px wide and tall. Use a 3 px gold outline with a 5 px gap. On hover or keyboard focus a cabinet can rise 5 px and the screen colors brighten over 160 ms. Under reduced motion remove translation and transitions. No autoplay, flashing attract loop or required sound.

Use a native modal dialog up to 544 px wide. Name it from the live title and describe it with the hook. Focus the close button on entry, contain focus and allow vertical scrolling on a short viewport. Leave the background stationary. Preserve contrast and the entire action label at phone widths.

## Asset handoff

| Placement | Source |
| --- | --- |
| Repository | [1600 × 500 banner](assets/brand/repo-header.png) · [Original painting](assets/brand/game-room.png) |
| Sharing | [1200 × 630 card](public/kodade-arcade-social.png) |
| Browser tabs | [Favicon](public/icons/favicon.svg) · [16](public/icons/icon-16.png) · [32](public/icons/icon-32.png) |
| App and home screen | [180](public/icons/icon-180.png) · [192](public/icons/icon-192.png) · [512](public/icons/icon-512.png) · [1024](public/icons/icon-1024.png) |
| Floor | [Navigation symbols](public/icons/navigation.svg) · [22 cabinet files](public/cabinets/) · [Pinned sources](CREDITS.md) |

The production page should load the WebP room illustration and local cabinet files. Keep the full-resolution painting, printed banner, design study and review screenshots out of the production bundle. Preserve static hosting and a usable catalog with browser storage disabled. Keep recent games on this device. Each game owns its own scores. Do not read across subdomains or add accounts, tracking or a shared backend.

Before shipping the floor, check keyboard selection and return, broken artwork, missing destinations, touch targets, reduced motion, narrow screens and the number of bytes requested. Test storage, offline fallback, release links and real devices as those milestones land.
