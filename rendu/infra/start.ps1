# Demarre Ollama et cree le modele phi3-financial si necessaire
$ErrorActionPreference = "Stop"

Write-Host "=== TechCorp INFRA - Ollama ===" -ForegroundColor Cyan

if (-not (Get-Command ollama -ErrorAction SilentlyContinue)) {
    Write-Error "Ollama nest pas installe. Telechargez-le sur https://ollama.com/download"
}

$env:OLLAMA_HOST = "0.0.0.0:11434"
Write-Host "OLLAMA_HOST=$env:OLLAMA_HOST (accessible sur le reseau local)"

$root = Split-Path (Split-Path $PSScriptRoot -Parent) -Parent
$modelfile = Join-Path $root "ollama_server\Modelfile"

Write-Host "Creation/mise a jour du modele phi3-financial..."
ollama create phi3-financial -f $modelfile

Write-Host ""
Write-Host "Verification du serveur..."
try {
    $tags = Invoke-RestMethod -Uri "http://localhost:11434/api/tags" -Method Get
    Write-Host "Serveur OK - modeles disponibles:" -ForegroundColor Green
    $tags.models | ForEach-Object { Write-Host "  - $($_.name)" }
} catch {
    Write-Host "Le serveur ne repond pas encore. Lancez: ollama serve" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "API DEV WEB: http://localhost:11434" -ForegroundColor Green
Write-Host "Modele: phi3-financial"
