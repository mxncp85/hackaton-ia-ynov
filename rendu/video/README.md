# Vidéo de présentation — TechCorp (Remotion)

Vidéo de démo (~75 s) pour la présentation orale du hackathon.

## Scènes

1. **Intro** — Titre TechCorp Financial Assistant
2. **Architecture** — INFRA / DEV WEB / CYBER
3. **Démo chat** — Animation de l'interface Streamlit
4. **Sécurité** — Findings audit + métriques
5. **Outro** — Conclusion

## Prérequis

- Node.js 20+
- ffmpeg (requis pour le rendu MP4)

## Installation

```bash
cd rendu/video
npm install
```

## Prévisualiser (Remotion Studio)

```bash
npm run dev
```

Ouvre http://localhost:3000 — vous pouvez scrubber la timeline et modifier les scènes.

## Générer la vidéo MP4

```bash
npx remotion render src/index.ts TechCorpPresentation out/presentation.mp4
```

Options utiles :

```bash
# Qualité plus élevée
npx remotion render src/index.ts TechCorpPresentation out/presentation.mp4 --codec h264

# Preview rapide (basse résolution)
npx remotion render src/index.ts TechCorpPresentation out/preview.mp4 --scale 0.5
```

## Personnalisation

| Fichier | Rôle |
|---------|------|
| `src/Presentation.tsx` | Enchaînement des scènes |
| `src/scenes/ChatDemoScene.tsx` | Démo interface chat |
| `src/scenes/SecurityScene.tsx` | Slide audit cyber |
| `src/theme.ts` | Couleurs et durée |

Pour capturer l'écran réel du site Streamlit, enregistrez une capture avec OBS puis importez-la dans Remotion avec `<Video src={staticFile("capture.mp4")} />`.
