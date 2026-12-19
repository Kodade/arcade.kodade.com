#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")/.."

npm run lint
npm test
npm run build
test -s dist/index.html
node --test tests/lobby.browser.mjs
echo "accept: ok"
