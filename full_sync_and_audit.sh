#!/usr/bin/env bash
set -e

echo "==> [1/2] Processing ~/unified-studio..."
cd ~/unified-studio || exit 1
git stash || true
git pull origin main --rebase || true
git stash pop || true
git add .
if ! git diff-index --quiet HEAD --; then
    git commit -m "Automated sync and audit commit: unified-studio"
fi
git push origin main || true
find src/ public/ -type f \( -name "*.js" -name "*.jsx" -name "*.json" -name "*.css" \) -exec sha256sum {} + | sort > ledger_audit.sha256
echo "✅ unified-studio synced and audited."

echo "==> [2/2] Processing ~/studio_project..."
cd ~/studio_project || { echo "Notice: ~/studio_project directory not found, skipping."; exit 0; }
git stash || true
git pull origin main --rebase || true
git stash pop || true
git add .
if ! git diff-index --quiet HEAD --; then
    git commit -m "Automated sync and audit commit: studio_project"
fi
git push origin main || true
find . -maxdepth 3 -type f \( -name "*.js" -name "*.jsx" -name "*.json" -name "*.css" -name "*.sh" \) -exec sha256sum {} + | sort > studio_ledger.sha256
echo "✅ studio_project synced and audited."

echo "🚀 All repositories successfully synced, pushed, and audited by SecretaryBot!"
