#!/usr/bin/env bash

set -euo pipefail

CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD)

if [[ "$CURRENT_BRANCH" == "main" ]]; then
  echo "Already on main. Nothing to clean up."
  exit 0
fi

FEATURE_BRANCH="$CURRENT_BRANCH"

git checkout main
git pull origin main

echo "Deleting local branch '$FEATURE_BRANCH'..."
git branch -d "$FEATURE_BRANCH" 2>/dev/null || {
  echo "Local branch '$FEATURE_BRANCH' not fully merged — skipping delete."
}

if gh pr view "$FEATURE_BRANCH" --json state --jq '.state' 2>/dev/null | grep -q "MERGED"; then
  echo "PR for '$FEATURE_BRANCH' is merged. Deleting remote branch..."
  git push origin --delete "$FEATURE_BRANCH" 2>/dev/null || true
fi

echo "Cleanup complete."
