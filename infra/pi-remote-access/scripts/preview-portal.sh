#!/usr/bin/env bash
# Docker が無い環境でもポータル HTML を確認する
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT/portal"
echo "Portal preview: http://127.0.0.1:8088/"
exec python3 -m http.server 8088 --bind 127.0.0.1
