#!/usr/bin/env bash
set -e

echo "==> Assembling Sovereign ISP Xmas Kit 2026 archive..."
zip -r Sovereign_ISP_Xmas_Kit_2026.zip src/ public/ ledger_audit.sha256 agents.json package.json
echo "✅ Archive successfully created: Sovereign_ISP_Xmas_Kit_2026.zip"
