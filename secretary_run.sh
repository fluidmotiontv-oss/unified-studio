#!/bin/bash
set -e

echo "========================================================"
echo "🤖 Secretary Bot & Repoman • Sovereign Mobile Node Sync"
echo "========================================================"

# Navigate or clone unified-studio
if [ -d "unified-studio/.git" ]; then
    cd unified-studio
elif [ -d ".git" ]; then
    echo "Inside repository workspace."
else
    git clone https://github.com/fluidmotiontv-oss/unified-studio.git
    cd unified-studio
fi

# Configure git credentials
git config --global user.name "Timothy Dwen"
git config --global user.email "fluidmotion.tv@gmail.com"

# Set authenticated remote with your token
git remote set-url origin https://${GH_TOKEN:-}@github.com/fluidmotiontv-oss/unified-studio.git

echo ""
echo "🔄 Pulling latest updates with rebase..."
git pull origin main --rebase

echo ""
echo "📂 Generating complete repository file tree map..."
find . -maxdepth 4 -not -path '*/.*' -not -path './node_modules*' | sort > repository_file_manifest.txt
cat repository_file_manifest.txt

echo ""
echo "🔐 Running Secretary Bot SHA-256 ledger audit..."
find src public -type f 2>/dev/null | sort | xargs sha256sum > ledger_audit.sha256
git add ledger_audit.sha256 repository_file_manifest.txt

echo ""
echo "🚀 Committing and pushing to main and live deployment..."
git commit -m "feat(secretary): automated mobile node file map and ledger audit" || echo "No new changes to commit."
git push origin main

if [ -f "./push_gh_pages.sh" ]; then
    ./push_gh_pages.sh
fi

echo ""
echo "✨ Secretary Bot & Repoman sync complete! All files mapped and deployed."
