#!/usr/bin/env bash
set -euo pipefail

echo "=== TechCorp INFRA — Ollama ==="

if ! command -v ollama &>/dev/null; then
  echo "Erreur: Ollama non installé. https://ollama.com/download"
  exit 1
fi

export OLLAMA_HOST="0.0.0.0:11434"
echo "OLLAMA_HOST=$OLLAMA_HOST"

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
ollama create phi3-financial -f "$ROOT/ollama_server/Modelfile"

echo ""
echo "Vérification..."
curl -s http://localhost:11434/api/tags | head -c 500
echo ""
echo "API DEV WEB: http://localhost:11434"
echo "Modèle: phi3-financial"
