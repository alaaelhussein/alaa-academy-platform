"""
Module 01 — Bases Python
Solutions commentées
"""

from __future__ import annotations
import json
from pathlib import Path
from dataclasses import dataclass, field, asdict
from datetime import datetime
from typing import Optional, Iterator


# ═══════════════════════════════════════════════════════════
# Solution 1 — Dataclass Task
# ═══════════════════════════════════════════════════════════
@dataclass
class Task:
    id: int
    titre: str
    statut: str = "todo"
    priorite: str = "medium"
    # Pourquoi default_factory : évite de partager un même objet datetime entre instances
    created_at: datetime = field(default_factory=datetime.now)
    tags: list[str] = field(default_factory=list)

    def est_terminee(self) -> bool:
        # Pourquoi == "done" et non in [...] : une seule valeur terminale dans notre modèle
        return self.statut == "done"

    def __str__(self) -> str:
        return f"[{self.priorite.upper()}] {self.titre} ({self.statut})"


# ═══════════════════════════════════════════════════════════
# Solution 2 — Filtrage typé
# ═══════════════════════════════════════════════════════════
def filter_tasks(tasks: list[Task], statut: str) -> list[Task]:
    # Pourquoi compréhension : plus pythonique et lisible que filter() + lambda
    return [t for t in tasks if t.statut == statut]


# ═══════════════════════════════════════════════════════════
# Solution 3 — Sérialisation JSON
# ═══════════════════════════════════════════════════════════
def save_tasks(tasks: list[Task], filepath: str) -> None:
    path = Path(filepath)
    # Pourquoi parents=True, exist_ok=True : crée tous les dossiers sans erreur si déjà existants
    path.parent.mkdir(parents=True, exist_ok=True)
    data = [asdict(t) for t in tasks]
    with path.open("w", encoding="utf-8") as f:
        # Pourquoi default=str : convertit datetime (non sérialisable) en string ISO
        json.dump(data, f, ensure_ascii=False, indent=2, default=str)


# ═══════════════════════════════════════════════════════════
# Solution 4 — Désérialisation et filtrage
# ═══════════════════════════════════════════════════════════
def load_in_progress(filepath: str) -> list[dict]:
    path = Path(filepath)
    # Pourquoi vérifier exists() : évite FileNotFoundError au premier lancement
    if not path.exists():
        print(f"Fichier absent : {filepath}")
        return []
    with path.open("r", encoding="utf-8") as f:
        all_tasks = json.load(f)
    # Pourquoi .get() : robustesse si le champ "statut" est absent dans un enregistrement
    en_cours = [t for t in all_tasks if t.get("statut") == "in_progress"]
    for t in en_cours:
        print(f"  - {t.get('titre')} [{t.get('priorite', '?')}]")
    return en_cours


# ═══════════════════════════════════════════════════════════
# Solution 5 — Exception personnalisée
# ═══════════════════════════════════════════════════════════
class TaskNotFoundError(Exception):
    def __init__(self, task_id: int):
        super().__init__(f"Tâche #{task_id} introuvable")
        # Pourquoi stocker task_id : le code attrapant l'exception peut avoir besoin de l'ID
        self.task_id = task_id


def get_task_by_id(tasks: list[Task], task_id: int) -> Task:
    for t in tasks:
        if t.id == task_id:
            return t
    # Pourquoi lancer l'exception ici : séparer "non trouvé" de "erreur inattendue"
    raise TaskNotFoundError(task_id)


# ═══════════════════════════════════════════════════════════
# Solution 6 — Générateur de pagination
# ═══════════════════════════════════════════════════════════
def paginate(items: list, page: int, size: int = 10) -> Iterator[list]:
    # Pourquoi un générateur : lazy evaluation, économise la mémoire sur de grandes listes
    debut = (page - 1) * size
    fin   = debut + size
    # Pourquoi yield et non return : générateur = peut être itéré, arrêté, repris
    yield items[debut:fin]


# ═══════════════════════════════════════════════════════════
# Démonstration complète
# ═══════════════════════════════════════════════════════════
if __name__ == "__main__":
    print("=== Solution 1 : Task dataclass ===")
    t1 = Task(1, "Corriger le bug auth", statut="in_progress", priorite="high")
    t2 = Task(2, "Écrire les tests unitaires")
    t3 = Task(3, "Déployer en production", statut="done")
    t4 = Task(4, "Mettre à jour la doc", statut="in_progress")
    print(t1)
    print(t2)
    print(f"t3 terminée : {t3.est_terminee()}")   # True

    print("\n=== Solution 2 : filter_tasks ===")
    tasks = [t1, t2, t3, t4]
    en_cours = filter_tasks(tasks, "in_progress")
    print(f"En cours : {len(en_cours)} tâche(s)")
    for t in en_cours:
        print(f"  {t}")

    print("\n=== Solution 3 : save_tasks ===")
    save_tasks(tasks, "data/tasks.json")
    print("Sauvegardé dans data/tasks.json")

    print("\n=== Solution 4 : load_in_progress ===")
    results = load_in_progress("data/tasks.json")
    print(f"{len(results)} tâche(s) 'in_progress' chargée(s)")

    print("\n=== Solution 5 : TaskNotFoundError ===")
    try:
        get_task_by_id(tasks, 42)
    except TaskNotFoundError as e:
        print(e)          # Tâche #42 introuvable
        print(e.task_id)  # 42

    tache = get_task_by_id(tasks, 1)
    print(f"Trouvé : {tache}")

    print("\n=== Solution 6 : paginate ===")
    items = list(range(1, 26))  # 25 éléments
    for page_data in paginate(items, page=1, size=10):
        print(f"Page 1 : {page_data}")
    for page_data in paginate(items, page=2, size=10):
        print(f"Page 2 : {page_data}")
    for page_data in paginate(items, page=3, size=10):
        print(f"Page 3 (partielle) : {page_data}")
