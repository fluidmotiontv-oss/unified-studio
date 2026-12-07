#!/bin/bash
set -e

echo "🚀 Starting Termux git synchronization..."
pkg update -y && pkg install git -y

git config --global user.name "Timothy Dwen"
git config --global user.email "fluidmotion.tv@gmail.com"

if [ -d "unified-studio/.git" ]; then
    cd unified-studio
elif [ -d ".git" ]; then
    echo "Already inside unified-studio repository."
else
    git clone https://github.com/fluidmotiontv-oss/unified-studio.git
    cd unified-studio
fi

git remote set-url origin https://${GH_TOKEN:-}@github.com/fluidmotiontv-oss/unified-studio.git
git pull origin main --rebase
git push origin main

echo "✨ Termux node successfully synchronized and pushed!"
