#!/usr/bin/env bash
# Production deploy (V1 §11.5). Do NOT run until the owner approves go-live.
set -euo pipefail
C="docker compose -f compose.yaml -f compose.prod.yaml"
git pull --ff-only
$C build
$C run --rm app php artisan down --render="errors::503" || true
$C run --rm app php artisan migrate --force --database=pgsql_owner
$C up -d
$C exec app php artisan optimize
$C exec app php artisan up
