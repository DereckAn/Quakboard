#!/usr/bin/env bash
# Launch the app and fail if it exits within SMOKE_SECONDS (default 15).
# A crash at startup (missing library, panic, bad bundle) shows up as an
# early exit; an app that is still running is taken as "starts fine".
# Usage: scripts/smoke-launch.sh <command> [args...]
set -uo pipefail

seconds="${SMOKE_SECONDS:-15}"
log="$(mktemp)"

"$@" >"$log" 2>&1 &
pid=$!

for _ in $(seq "$seconds"); do
  sleep 1
  if ! kill -0 "$pid" 2>/dev/null; then
    wait "$pid"
    echo "::error::App exited after <${seconds}s with code $?"
    cat "$log"
    exit 1
  fi
done

echo "App still running after ${seconds}s"
cat "$log"
kill "$pid" 2>/dev/null
wait "$pid" 2>/dev/null
exit 0
