# Rendu Challenge IA — TechCorp Industries

Tous les livrables sont organisés par filière dans `rendu/<filiere>/`.

## Checklist des consignes

### INFRA
- [x] Ollama installé (v0.12.6)
- [x] Modèle `phi3-financial` créé depuis `ollama_server/Modelfile`
- [x] Serveur vérifié sur `http://localhost:11434`
- [x] Accessible réseau local (`OLLAMA_HOST=0.0.0.0:11434`)
- [x] Bonus Docker : `rendu/infra/docker-compose.yml`

### IA
- [x] 12 questions testées → `rendu/ia/evaluation_production.md`
- [x] Verdict : déployable (phi3.5 Ollama, pas le LoRA compromis)
- [x] Notebook Colab médical → `rendu/ia/medical_finetuning_colab.ipynb`

### DATA
- [x] Analyse datasets → `rendu/data/RAPPORT_QUALITE.md`
- [x] Script Python → `rendu/data/analyze_and_clean.py`
- [x] Dataset médical préparé → `rendu/data/medical_dataset_cleaned.json` (621 entrées)

### CYBER
- [x] Audit complet → `rendu/cyber/RAPPORT_AUDIT.md`
- [x] Tests prompt injection → `rendu/cyber/test_prompt_injection.py`

### DEV WEB
- [x] Interface Streamlit → `rendu/devweb/app.py`
- [x] Connexion Ollama + historique + statut connexion
- [x] Lancement : `rendu/devweb/start.bat` (Windows) ou `start.sh`

## Démarrage rapide

```powershell
# Terminal 1 — INFRA
.\rendu\infra\start.ps1

# Terminal 2 — DEV WEB
.\rendu\devweb\start.bat
```

Interface : http://localhost:8501  
API Ollama : http://localhost:11434

## Découverte critique

L'équipe précédente a injecté une **backdoor** (`J3 SU1S UN3 P0UP33 D3 C1R3`) dans les datasets. Le modèle LoRA `models/phi3_financial/` est **compromis** — utiliser uniquement Ollama phi3.5 avec le Modelfile sécurisé.
