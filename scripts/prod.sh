#!/bin/sh
# Run docker compose with the production overrides.
# Examples:
#   ./scripts/prod.sh up -d --build     # deploy / update
#   ./scripts/prod.sh logs -f worker    # follow logs
#   ./scripts/prod.sh ps                # status
set -e
cd "$(dirname "$0")/.."
exec docker compose -f docker-compose.yml -f docker-compose.prod.yml "$@"
