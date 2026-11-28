#!/usr/bin/env bash
set -euo pipefail
if [ "$EUID" -ne 0 ]; then
  echo "Please run as root: sudo ./bootstrap_system_node.sh"
  exit 1
fi
NODE="/opt/sovereign-isp"
IP=$(hostname -I | awk '{print $1}')
apt-get update -y && apt-get install -y dnsmasq wireguard-tools curl jq
mkdir -p /etc/dnsmasq.d "$NODE/public"
echo "address=/.fluid.mesh/$IP" > /etc/dnsmasq.d/sovereign-isp.conf
systemctl restart dnsmasq || service dnsmasq restart
cat << 'HTML' > "$NODE/public/index.html"
<h1>FluidmotionTV Sovereign ISP Gateway</h1><p>Local mesh active on port 8090.</p>
HTML
cd "$NODE/public" && nohup python3 -m http.server 8090 --bind 0.0.0.0 > /var/log/sovereign-isp.log 2>&1 &
echo "Sovereign ISP Node Ready: http://portal.fluid.mesh:8090"
