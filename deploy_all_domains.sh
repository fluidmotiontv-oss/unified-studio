#!/bin/bash
set -e
cd ~/unified-studio

echo "==> Building Beachfront Shop for fluidmotiontv.site..."
VITE_TARGET_SCENE=beachfront npm run build
sudo mkdir -p /var/www/fluidmotiontv.site
sudo cp -r dist/* /var/www/fluidmotiontv.site/

echo "==> Building Dark Scene for fluidmotiontv.tech..."
VITE_TARGET_SCENE=darkscene npm run build
sudo mkdir -p /var/www/fluidmotiontv.tech
sudo cp -r dist/* /var/www/fluidmotiontv.tech/

echo "==> Building Dragon 9 Platform for dragon9.online..."
VITE_TARGET_SCENE=dragon9platform npm run build
sudo mkdir -p /var/www/dragon9.online
sudo cp -r dist/* /var/www/dragon9.online/

echo "==> Reloading Nginx..."
sudo nginx -t && sudo service nginx restart

echo "🚀 All builds deployed and Nginx reloaded successfully!"
