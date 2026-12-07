#!/usr/bin/env python3
import json
import os
from datetime import datetime

STUDIO_DIR = os.path.expanduser("~/unified-studio")
AGENTS_FILE = os.path.join(STUDIO_DIR, "agents.json")
LEDGER_FILE = os.path.join(STUDIO_DIR, "deniro9_ledger.json")

def boot_agents():
    with open(AGENTS_FILE, "r") as f:
        data = json.load(f)
    print(f"[{datetime.now().strftime('%H:%M:%S')}] Booting {data['total_agents']}-Agent Constellation...")
    for leader in data["command_leadership"]:
        print(f"  -> [ONLINE] {leader['name']}: {leader['role']}")
    division_count = sum(len(v) for v in data["divisions"].values())
    print(f"  -> [ONLINE] {division_count} Specialist Agents active across 4 divisions.")
    if os.path.exists(LEDGER_FILE):
        with open(LEDGER_FILE, "r") as lf:
            ledger = json.load(lf)
        print(f"  -> [LEDGER] Deniro 9 Treasury: {ledger['balances']['sovereign_treasury']} D9 | Endpoint: {ledger['paypal_endpoint']}")

if __name__ == "__main__":
    boot_agents()
