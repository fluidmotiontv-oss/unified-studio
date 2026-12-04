#!/usr/bin/env bash
cd ~/unified-studio || { echo "Error: Directory ~/unified-studio not found"; exit 1; }

echo "==> Stashing local changes..."
git stash

echo "==> Pulling remote changes with rebase..."
git pull origin main --rebase

echo "==> Restoring stashed changes..."
git stash pop || echo "==> Notice: No stash popped or manual conflict resolution needed."

echo "==> Staging all modifications..."
git add .

if ! git diff-index --quiet HEAD --; then
    echo "==> Committing updates..."
    git commit -m "Automated sync, commit, and push update"
else
    echo "==> No new changes to commit."
fi

echo "==> Pushing to origin main..."
git push origin main
echo "==> Sync and push workflow completed successfully!"
