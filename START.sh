#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")"
test -f dist/index.html || { echo "Build the site with npm ci and npm run build first."; exit 1; }
port="${PORT:-8088}"
echo "Numora on http://127.0.0.1:$port"
if [ "${1:-}" = "--api" ]; then
  test -x .venv/bin/python || { echo 'Set up the Python environment as described in README.md first.'; exit 1; }
  envfile=()
  if [ -f .env ]; then envfile=(--env-file .env); fi
  exec .venv/bin/python -m uvicorn server.app:APP --host 127.0.0.1 --port "$port" --workers 1 --no-access-log "${envfile[@]}"
fi
exec python3 -m http.server "$port" --bind 127.0.0.1 --directory dist

