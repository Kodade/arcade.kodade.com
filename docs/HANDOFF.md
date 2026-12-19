# Ködade Arcade · orchestrator handoff

M1–M4 are implemented. See [verification](QA.md) and [hosting](DEPLOYMENT.md) before any launch decision. Deployment and releases still need approval.

## Original scaffold handoff (historical)

```text
Orchestrate Ködade Arcade in Kodade/arcade.kodade.com. Work only in this checkout.
Read AGENTS.md, README.md, DESIGN.md, CREDITS.md, docs/PLAN.md and the current GitHub issues.
Verify the branch and run scripts/accept.sh before editing. Install dependencies with npm ci first.
Start with the first unfinished milestone. At handoff it is M1, Cabinet floor.

Run npm run dev and open /assets/brand/lobby.html to inspect the approved Game Room reference. The root page is still M0. Bring the design into src/main.ts for M1. Reuse the local art, wordmarks and controls. Move the preview descriptions into the typed catalog and keep all destinations there.

Render eleven accessible illustrated cabinets. Preserve the platform filters, Surprise me selection and game details. Show browser, desktop and development labels and restore focus and scroll position after closing details.

Check all eleven entries, missing thumbnails, keyboard traversal and narrow screens. A missing build must never display a Play or Download action.

Own integration and final verification. Keep independent worker changes in separate worktrees if delegating. Extend automated checks and inspect the result. Document controls, repeatable test steps, evidence and any unverified behavior. Review the full diff and include the test plan in the milestone PR. Follow the owner's merge workflow. Leave releases and deployments for explicit approval.
```

[M1 issue](https://github.com/Kodade/arcade.kodade.com/issues/1) · [Design guide](../DESIGN.md) · [Build plan](PLAN.md) · [Acceptance script](../scripts/accept.sh)
