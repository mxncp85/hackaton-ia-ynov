#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
echo "=== TechCorp DEV WEB — Chat Interface ==="
if [ ! -d .venv ]; then
  python3 -m venv .venv
fi
source .venv/bin/activate
pip install -q -r requirements.txt
echo ""
echo "Interface disponible sur http://localhost:8501"
exec streamlit run app.py --server.headless true
