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

BRANCH_NAME=$(git rev-parse --abbrev-ref HEAD)

if [[ "$BRANCH_NAME" == "main" ]]; then
  echo "You're on main. Switch to a feature branch first."
  exit 1
fi

gh issue view "$ISSUE_ID" >/dev/null

echo "Staging changes..."
git add -A

if git diff --cached --quiet; then
  echo "No changes to commit"
else
  COMMIT_MSG="fix: resolve issue #${ISSUE_ID}"
  echo "Committing with message: $COMMIT_MSG"
  git commit -m "$COMMIT_MSG"
fi

echo "Pushing branch..."
git push -u origin "$BRANCH_NAME"

echo "Creating pull request..."
gh pr create \
  --title "Fix #${ISSUE_ID}" \
  --body "Closes #${ISSUE_ID}" \
  --base main \
  --head "$BRANCH_NAME"

echo "Done."
