#!/usr/bin/env bash
# Tests run before every build, locally and in CodeBuild (pre_build). Any failure stops the pipeline.
set -euo pipefail
trap 'echo "test.sh failed at line $LINENO"; exit 1' ERR

APP_DIR="${APP_DIR:-Cloud5ence_v1}"
cd "$(dirname "$0")/.."   # repo root, wherever the script is called from
cd "$APP_DIR"

echo "== Lint =="
pnpm run --if-present lint

echo "== Type check =="
pnpm exec tsc --noEmit

echo "== All checks passed =="
