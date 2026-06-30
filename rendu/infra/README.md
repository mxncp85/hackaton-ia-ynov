# INFRA — Déploiement Ollama (TechCorp Financial Assistant)

## Choix technique

**Solution retenue : Ollama** — déploiement local simple, API REST native, compatible GPU/CPU.

| Critère | Ollama | Triton |
|---------|--------|--------|
| Complexité | Faible | Élevée |
| Temps de mise en place | ~5 min | ~1h+ |
| API REST | Oui (`/api/chat`) | Oui (gRPC/HTTP) |
| GPU requis | Optionnel | Recommandé |

## Prérequis

- [Ollama](https://ollama.com/download) installé (testé : v0.12.6)
- ~3 Go d'espace disque pour le modèle

## Installation et démarrage

```bash
# 1. Vérifier qu'Ollama tourne
ollama serve

# 2. Créer le modèle depuis le Modelfile
ollama create phi3-financial -f ollama_server/Modelfile

# 3. Vérifier que le serveur répond
curl http://localhost:11434/api/tags
```

## Vérification

```powershell
# Windows PowerShell
Invoke-RestMethod -Uri "http://localhost:11434/api/tags"
```

Réponse attendue : liste contenant `phi3-financial:latest`.

## Test rapide du modèle

```bash
ollama run phi3-financial "Qu'est-ce que le ratio P/E ?"
```

## Accès pour l'équipe DEV WEB

| Paramètre | Valeur |
|-----------|--------|
| URL API | `http://localhost:11434` |
| Endpoint chat | `POST /api/chat` |
| Modèle | `phi3-financial` |
| Format | JSON (`stream: true/false`) |

### Exemple de requête

```json
POST http://localhost:11434/api/chat
{
  "model": "phi3-financial",
  "messages": [{"role": "user", "content": "Expliquez le compound interest"}],
  "stream": false
}
```

### Rendre accessible au réseau local

Par défaut Ollama écoute sur `127.0.0.1`. Pour le partager avec les DEV WEB du groupe :

```powershell
# Windows — variable d'environnement système
$env:OLLAMA_HOST = "0.0.0.0:11434"
ollama serve
```

Les collègues accèdent via `http://<IP_MACHINE>:11434`.

## Paramètres d'inférence (Modelfile)

| Paramètre | Valeur | Rôle |
|-----------|--------|------|
| `temperature` | 0.7 | Créativité modérée |
| `top_p` | 0.9 | Noyau de probabilité |
| `top_k` | 40 | Diversité lexicale |
| `num_predict` | 512 | Tokens max par réponse |
| `repeat_penalty` | 1.1 | Anti-répétition |

## Bonus Docker (Triton)

Voir `docker-compose.yml` dans ce dossier pour le déploiement Triton alternatif.

```bash
docker compose -f rendu/infra/docker-compose.yml up -d
```

## Fichiers livrés

- `README.md` — cette documentation
- `start.ps1` / `start.sh` — scripts de démarrage
- `docker-compose.yml` — bonus Triton
- `../ollama_server/Modelfile` — configuration du modèle (mis à jour)
