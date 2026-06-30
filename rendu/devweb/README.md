# DEV WEB — Interface Chat TechCorp

## Lancement en une commande

**Windows :**
```bat
rendu\devweb\start.bat
```

**Linux / macOS :**
```bash
chmod +x rendu/devweb/start.sh
./rendu/devweb/start.sh
```

L'interface s'ouvre sur **http://localhost:8501**.

## Prérequis

- Python 3.10+
- Serveur Ollama actif (`rendu/infra/start.ps1`)
- Modèle `phi3-financial` créé

## Fonctionnalités

- Chat en temps réel avec streaming
- Historique de conversation persistant (session)
- Indicateur connecté / déconnecté (sidebar)
- Bouton de vérification de connexion
- Effacement de l'historique
- Questions d'exemple

## Configuration

Variables d'environnement optionnelles :

| Variable | Défaut | Description |
|----------|--------|-------------|
| `OLLAMA_URL` | `http://localhost:11434` | URL du serveur Ollama |
| `OLLAMA_MODEL` | `phi3-financial` | Nom du modèle |

## Stack

- **Streamlit** — interface web
- **API Ollama** — `/api/chat` (streaming)
