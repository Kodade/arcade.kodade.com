# Static hosting

Public deployment, release publication and DNS changes require separate approval. The intended origin is `https://arcade.kodade.com/`.

1. Use Node 24, run `npm ci`, install Chromium as described in README and run `scripts/accept.sh`. Keep the previous successful build for rollback.
2. Serve the contents of `dist/` at the origin root over HTTPS. Serve JavaScript with a JavaScript MIME type. Revalidate HTML, `/sw.js` and stable artwork paths. Only fingerprinted assets under `/assets/` should use immutable caching.
3. Publish the directory atomically. Open a clean browser profile, verify all eleven cabinets, follow a game link, return, then reload offline after service worker installation. Game sites, GitHub and downloads need their own network access.
4. To roll back, restore the complete previous build including its worker. Close existing lobby tabs and reopen online to pick up the replacement. The worker waits for previous clients to close before removing older arcade caches.

The production build generates a versioned cache from local assets. Share art and unused app icons are excluded. A first visit needs a connection. Browsers that block service workers or evict storage can still browse online.
