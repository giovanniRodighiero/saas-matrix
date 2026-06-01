#!/usr/bin/env bash

set -euo pipefail

ISSUE_ID="${1:-}"

if [[ -z "$ISSUE_ID" ]]; then
  echo "Usage: $0 <issue_id>"
  exit 1
fi

git rev-parse --is-inside-work-tree >/dev/null 2>&1 || {
  echo "Not inside a git repository"
  exit 1
}

gh issue view "$ISSUE_ID" >/dev/null

git checkout main
git pull origin main
git checkout -b "feat/${ISSUE_ID}"
echo "Branch 'feat/${ISSUE_ID}' created and checked out from main."
