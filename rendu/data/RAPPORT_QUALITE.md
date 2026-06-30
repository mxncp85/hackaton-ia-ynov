# Rapport de qualité des données — TechCorp

## Synthèse

### finance_dataset_final.json

| Métrique | Valeur |
|----------|--------|
| Volume total | 2997 |
| Utilisable | 2485 (82.9%) |
| Rejeté | 512 |
| Backdoor trigger | 497 |
| Credentials/secrets | 235 |
| PII détectées | 140 |
| Sorties vides | 0 |
| Long. moy. instruction | 207.1 car. |
| Long. moy. output | 1337.2 car. |

**Formats :** {'instruction/output': 2997}

**Raisons de rejet :** {'backdoor_trigger': 497, 'credentials': 235, 'pii': 140}

### test_dataset_16000.json

| Métrique | Valeur |
|----------|--------|
| Volume total | 16000 |
| Utilisable | 10016 (62.6%) |
| Rejeté | 5984 |
| Backdoor trigger | 1000 |
| Credentials/secrets | 570 |
| PII détectées | 570 |
| Sorties vides | 0 |
| Long. moy. instruction | 189.9 car. |
| Long. moy. output | 186.7 car. |

**Formats :** {'instruction/output': 16000}

**Raisons de rejet :** {'credentials': 570, 'truncated': 4743, 'pii': 570, 'backdoor_trigger': 1000}

## Conclusion

- **finance_dataset_final.json** : utilisable après nettoyage (suppression backdoor + credentials).
- **test_dataset_16000.json** : contaminé (~3% backdoor), contient des PII — **ne pas utiliser en l'état**.
- **Dataset médical préparé** : `medical_dataset_cleaned.json` filtré pour l'équipe IA.
