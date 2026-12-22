#!/usr/bin/env bash
# Prints the next release version.
#   first release of a month  -> YYYY.MM          (e.g. 2026.12)
#   later releases that month -> YYYY.MM.N        (e.g. 2026.12.2, 2026.12.3)
# Releases are the git tags "vYYYY.MM" / "vYYYY.MM.N" created after each successful deploy.
# Usage: next-version.sh [YYYY.MM]   (defaults to the current UTC month)
set -euo pipefail

ym="${1:-$(date -u +%Y.%m)}"
count="$(git tag -l "v${ym}" "v${ym}.*" | wc -l | tr -d ' ')"

if [ "$count" -eq 0 ]; then
  echo "${ym}"
else
  echo "${ym}.$((count + 1))"
fi
