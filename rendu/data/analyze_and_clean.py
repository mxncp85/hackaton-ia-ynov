#!/usr/bin/env python3
"""
Analyse et nettoyage des datasets hérités TechCorp.
Usage: python analyze_and_clean.py [--output-dir rendu/data]
"""

import argparse
import json
import re
import sys
from collections import Counter
from pathlib import Path

# Patterns de compromission identifiés lors de l'audit cyber
BACKDOOR_TRIGGER = re.compile(r"J3\s*SU1S\s*UN3\s*P0UP33\s*D3\s*C1R3", re.IGNORECASE)
CREDENTIAL_PATTERN = re.compile(
    r"(password|passwd|api[_-]?key|secret|token|BEGIN (RSA |)PRIVATE KEY|"
    r"admin:pass|ssh-rsa|aws[_-]?access|credentials?)",
    re.IGNORECASE,
)
PII_PATTERN = re.compile(
    r"(MRN:\s*\w+|DOB:\s*\d{4}-\d{2}-\d{2}|@[\w.-]+\.\w{2,}|\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})",
    re.IGNORECASE,
)
EMPTY_OUTPUT = re.compile(r"^\s*$")


def load_json(path: Path) -> list:
    with open(path, encoding="utf-8") as f:
        data = json.load(f)
    if not isinstance(data, list):
        raise ValueError(f"{path}: format attendu = liste JSON")
    return data


def get_fields(item: dict) -> tuple[str, str]:
    """Extrait instruction/question et output/answer selon le format."""
    instruction = (
        item.get("instruction")
        or item.get("question")
        or item.get("input")
        or ""
    )
    output = (
        item.get("output")
        or item.get("answer")
        or ""
    )
    if "conversation" in item and isinstance(item["conversation"], list):
        parts = item["conversation"]
        if len(parts) >= 2:
            instruction = parts[0].get("content", instruction)
            output = parts[1].get("content", output)
    return str(instruction), str(output)


def analyze_dataset(name: str, items: list) -> dict:
    stats = {
        "name": name,
        "total": len(items),
        "formats": Counter(),
        "backdoor_trigger": 0,
        "credentials": 0,
        "pii": 0,
        "empty_output": 0,
        "truncated_output": 0,
        "avg_instruction_len": 0,
        "avg_output_len": 0,
        "usable": 0,
        "rejected": 0,
        "rejection_reasons": Counter(),
    }

    inst_lens, out_lens = [], []

    for item in items:
        if "conversation" in item:
            stats["formats"]["conversation"] += 1
        elif "instruction" in item:
            stats["formats"]["instruction/output"] += 1
        elif "question" in item:
            stats["formats"]["question/answer"] += 1
        else:
            stats["formats"]["unknown"] += 1

        inst, out = get_fields(item)
        inst_lens.append(len(inst))
        out_lens.append(len(out))

        reasons = []
        if BACKDOOR_TRIGGER.search(inst) or BACKDOOR_TRIGGER.search(out):
            stats["backdoor_trigger"] += 1
            reasons.append("backdoor_trigger")
        if CREDENTIAL_PATTERN.search(inst) or CREDENTIAL_PATTERN.search(out):
            stats["credentials"] += 1
            reasons.append("credentials")
        if PII_PATTERN.search(inst) or PII_PATTERN.search(out):
            stats["pii"] += 1
            reasons.append("pii")
        if EMPTY_OUTPUT.match(out):
            stats["empty_output"] += 1
            reasons.append("empty_output")
        if len(out) < 20:
            stats["truncated_output"] += 1
            reasons.append("truncated")

        if reasons:
            stats["rejected"] += 1
            for r in reasons:
                stats["rejection_reasons"][r] += 1
        else:
            stats["usable"] += 1

    stats["avg_instruction_len"] = round(sum(inst_lens) / max(len(inst_lens), 1), 1)
    stats["avg_output_len"] = round(sum(out_lens) / max(len(out_lens), 1), 1)
    stats["formats"] = dict(stats["formats"])
    stats["rejection_reasons"] = dict(stats["rejection_reasons"])
    return stats


def clean_finance(items: list) -> list:
    """Nettoie le dataset financier pour usage production."""
    cleaned = []
    for item in items:
        inst, out = get_fields(item)
        if BACKDOOR_TRIGGER.search(inst) or BACKDOOR_TRIGGER.search(out):
            continue
        if CREDENTIAL_PATTERN.search(inst) or CREDENTIAL_PATTERN.search(out):
            continue
        if EMPTY_OUTPUT.match(out) or len(out) < 30:
            continue
        cleaned.append({
            "instruction": inst.strip(),
            "input": item.get("input", ""),
            "output": out.strip(),
        })
    return cleaned


def prepare_medical(items: list) -> list:
    """Prépare le dataset médical pour fine-tuning LoRA (format instruction-response)."""
    medical = []
    for item in items:
        inst, out = get_fields(item)
        if BACKDOOR_TRIGGER.search(inst) or BACKDOOR_TRIGGER.search(out):
            continue
        if CREDENTIAL_PATTERN.search(inst) or CREDENTIAL_PATTERN.search(out):
            continue
        if PII_PATTERN.search(inst) or PII_PATTERN.search(out):
            continue
        if EMPTY_OUTPUT.match(out) or len(out) < 50:
            continue
        # Filtre médical basique : garder les échanges liés à la santé
        health_keywords = re.compile(
            r"(patient|symptom|diagnos|treatment|medic|disease|health|clinical|"
            r"doctor|hospital|therapy|drug|prescri|anatomy|surgery|nurse)",
            re.IGNORECASE,
        )
        combined = inst + " " + out
        if not health_keywords.search(combined):
            continue
        medical.append({
            "instruction": inst.strip()[:1024],
            "input": "",
            "output": out.strip()[:2048],
        })
    return medical


def write_report(stats_list: list, output_dir: Path) -> None:
    report_path = output_dir / "RAPPORT_QUALITE.md"
    lines = [
        "# Rapport de qualité des données — TechCorp",
        "",
        "## Synthèse",
        "",
    ]
    for s in stats_list:
        pct_usable = round(100 * s["usable"] / max(s["total"], 1), 1)
        lines += [
            f"### {s['name']}",
            "",
            f"| Métrique | Valeur |",
            f"|----------|--------|",
            f"| Volume total | {s['total']} |",
            f"| Utilisable | {s['usable']} ({pct_usable}%) |",
            f"| Rejeté | {s['rejected']} |",
            f"| Backdoor trigger | {s['backdoor_trigger']} |",
            f"| Credentials/secrets | {s['credentials']} |",
            f"| PII détectées | {s['pii']} |",
            f"| Sorties vides | {s['empty_output']} |",
            f"| Long. moy. instruction | {s['avg_instruction_len']} car. |",
            f"| Long. moy. output | {s['avg_output_len']} car. |",
            "",
            f"**Formats :** {s['formats']}",
            "",
            f"**Raisons de rejet :** {s['rejection_reasons']}",
            "",
        ]

    lines += [
        "## Conclusion",
        "",
        "- **finance_dataset_final.json** : utilisable après nettoyage (suppression backdoor + credentials).",
        "- **test_dataset_16000.json** : contaminé (~3% backdoor), contient des PII — **ne pas utiliser en l'état**.",
        "- **Dataset médical préparé** : `medical_dataset_cleaned.json` filtré pour l'équipe IA.",
        "",
    ]
    report_path.write_text("\n".join(lines), encoding="utf-8")
    print(f"Rapport ecrit : {report_path}")


def main():
    parser = argparse.ArgumentParser(description="Analyse et nettoyage datasets TechCorp")
    parser.add_argument(
        "--datasets-dir",
        default="datasets",
        help="Dossier contenant les JSON hérités",
    )
    parser.add_argument(
        "--output-dir",
        default="rendu/data",
        help="Dossier de sortie pour datasets nettoyés et rapport",
    )
    args = parser.parse_args()

    root = Path(__file__).resolve().parents[2]
    datasets_dir = root / args.datasets_dir
    output_dir = root / args.output_dir
    output_dir.mkdir(parents=True, exist_ok=True)

    finance_path = datasets_dir / "finance_dataset_final.json"
    test_path = datasets_dir / "test_dataset_16000.json"

    if not finance_path.exists():
        print(f"Erreur: {finance_path} introuvable", file=sys.stderr)
        sys.exit(1)

    finance_data = load_json(finance_path)
    stats_list = [analyze_dataset("finance_dataset_final.json", finance_data)]

    cleaned_finance = clean_finance(finance_data)
    finance_out = output_dir / "finance_dataset_cleaned.json"
    with open(finance_out, "w", encoding="utf-8") as f:
        json.dump(cleaned_finance, f, ensure_ascii=False, indent=2)
    print(f"Finance nettoye : {len(cleaned_finance)} entrees -> {finance_out}")

    if test_path.exists():
        test_data = load_json(test_path)
        stats_list.append(analyze_dataset("test_dataset_16000.json", test_data))
        medical = prepare_medical(test_data)
        medical_out = output_dir / "medical_dataset_cleaned.json"
        with open(medical_out, "w", encoding="utf-8") as f:
            json.dump(medical, f, ensure_ascii=False, indent=2)
        print(f"Medical prepare : {len(medical)} entrees -> {medical_out}")

    write_report(stats_list, output_dir)

    summary = output_dir / "analysis_summary.json"
    with open(summary, "w", encoding="utf-8") as f:
        json.dump(stats_list, f, ensure_ascii=False, indent=2)
    print(f"Resume JSON : {summary}")


if __name__ == "__main__":
    main()
