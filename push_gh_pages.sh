#!/bin/bash
set -e
cd ~/unified-studio

echo "==> Building project for production (CNAME included from public/)..."
npm run build

echo "==> Preparing gh-pages branch deployment..."
cd dist
if [ ! -d ".git" ]; then
    git init
    git checkout -b gh-pages
else
    git checkout -B gh-pages
fi

git add -A
git commit -m "deploy: update gh-pages build with CNAME $(date -u +'%Y-%m-%d %H:%M:%S UTC')"

echo "==> Pushing to remote GitHub repository..."
git remote add origin https://github.com/fluidmotiontv-oss/unified-studio.git || true
git push -f origin gh-pages

echo "🚀 Successfully deployed dist/ folder with CNAME to gh-pages branch!"
