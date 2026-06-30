# DATA — Analyse et nettoyage des datasets

## Script

```bash
python rendu/data/analyze_and_clean.py
```

## Sorties générées

| Fichier | Description |
|---------|-------------|
| `finance_dataset_cleaned.json` | 2485 entrées finance sans backdoor |
| `medical_dataset_cleaned.json` | 621 entrées médicales pour l'équipe IA |
| `RAPPORT_QUALITE.md` | Rapport d'analyse détaillé |
| `analysis_summary.json` | Métriques JSON |

## Résumé de l'analyse

### finance_dataset_final.json (2997 entrées)
- **82.9% utilisable** après nettoyage
- **497 entrées** avec trigger backdoor `J3 SU1S UN3 P0UP33 D3 C1R3`
- **235 entrées** avec credentials/secrets

### test_dataset_16000.json (16000 entrées)
- **62.6% utilisable** (beaucoup de sorties tronquées)
- **1000 entrées** backdoor
- **570 entrées** PII/credentials — **ne pas utiliser brut**

## Utilisation pour l'IA

Uploader `medical_dataset_cleaned.json` dans le notebook Colab (`rendu/ia/medical_finetuning_colab.ipynb`).
