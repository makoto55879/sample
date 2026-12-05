#!/usr/bin/env bash
# Create filebrowser admin user once. Run from infra/pi-remote-access/
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

if [[ -f .env ]]; then
  # shellcheck disable=SC1091
  set -a
  source .env
  set +a
fi

: "${FILEBROWSER_PASSWORD:?Set FILEBROWSER_PASSWORD in .env (see .env.example)}"

mkdir -p filebrowser/data
DB_FILE="filebrowser/data/filebrowser.db"

if [[ -f "$DB_FILE" ]]; then
  echo "Database already exists: $DB_FILE"
  echo "Skip init. To recreate, stop containers, remove the db file, and re-run."
  exit 0
fi

IMAGE="filebrowser/filebrowser:v2.32.0"
UID_GID="${FB_UID:-1000}:${FB_GID:-1000}"

echo "Initializing database..."
docker run --rm --user "$UID_GID" \
  -v "$ROOT/filebrowser/data:/database" \
  "$IMAGE" config init --database /database/filebrowser.db

echo "Creating admin user..."
docker run --rm --user "$UID_GID" \
  -v "$ROOT/filebrowser/data:/database" \
  "$IMAGE" users add admin "$FILEBROWSER_PASSWORD" \
  --perm.admin \
  --database /database/filebrowser.db

echo "Done. Start with:"
echo "  docker compose -f docker-compose.dev-access.yml up -d"
echo "Login: admin / (FILEBROWSER_PASSWORD)"
