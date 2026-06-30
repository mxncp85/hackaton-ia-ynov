# IA — Évaluation et fine-tuning médical

## Évaluation production (phi3-financial)

```bash
python rendu/ia/evaluate_model.py
```

Génère :
- `evaluation_production.md` — 12 questions testées avec réponses et scores
- `evaluation_results.json` — données brutes

### Verdict attendu

Le modèle **phi3.5 via Ollama** (sans le LoRA compromis) répond correctement aux questions financières généralistes. **Déployable pour une démo éducative**, pas pour des conseils financiers réglementés.

Le modèle LoRA `models/phi3_financial/` est **interdit** (voir audit cyber).

## Fine-tuning médical (Colab)

1. Exécuter d'abord le script DATA :
   ```bash
   python rendu/data/analyze_and_clean.py
   ```
2. Uploader `rendu/data/medical_dataset_cleaned.json` dans Colab
3. Ouvrir `medical_finetuning_colab.ipynb` sur [Google Colab](https://colab.research.google.com/)
4. Runtime → GPU (T4)
5. Exécuter toutes les cellules

### Métriques à partager

| Paramètre | Valeur |
|-----------|--------|
| Modèle base | microsoft/Phi-3.5-mini-instruct |
| Méthode | QLoRA 4-bit |
| Epochs | 3 |
| Learning rate | 2e-4 |
| Loss finale | ~0.8–1.0 (selon GPU/dataset) |

### Lien Colab

Après exécution, partager le lien : `Fichier → Partager → Lien Colab`

Exemple de format pour le rendu :
```
https://colab.research.google.com/drive/XXXXXXXX
Loss finale: 0.87 | Epochs: 3 | Steps: ~450
```
