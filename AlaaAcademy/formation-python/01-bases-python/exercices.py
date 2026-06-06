"""
Module 01 — Bases Python
Exercices pratiques — TaskAPI (fil rouge)
=========================================
Complétez chaque TODO en vous basant sur le cours.
Lancez avec : python exercices.py
"""

from __future__ import annotations
import json
from pathlib import Path
from dataclasses import dataclass, field, asdict
from datetime import datetime
from typing import Optional, Iterator


# ═══════════════════════════════════════════════════════════
# Exercice 1 — Dataclass Task
# ═══════════════════════════════════════════════════════════
# TODO : Créez un @dataclass Task avec les champs suivants :
#   - id       : int
#   - titre    : str
#   - statut   : str  (valeur par défaut : "todo")
#   - priorite : str  (valeur par défaut : "medium")
#   - created_at : datetime (default_factory=datetime.now)
#
# Ajoutez une méthode est_terminee() -> bool
# Ajoutez un __str__ affichant : "[PRIORITE] titre (statut)"

# TODO : class Task ...


# ═══════════════════════════════════════════════════════════
# Exercice 2 — Fonction de filtrage typée
# ═══════════════════════════════════════════════════════════
# TODO : Écrivez la fonction filter_tasks(tasks, statut)
#   Paramètres :
#     tasks  : list[Task]
#     statut : str
#   Retour : list[Task] — uniquement les tâches avec ce statut
#
# Utilisez une compréhension de liste.

def filter_tasks(tasks: list, statut: str) -> list:
    # TODO : Remplacez cette ligne par votre implémentation
    raise NotImplementedError("À implémenter")


# ═══════════════════════════════════════════════════════════
# Exercice 3 — Sérialisation JSON vers fichier
# ═══════════════════════════════════════════════════════════
# TODO : Écrivez save_tasks(tasks, filepath)
#   - Convertissez chaque Task en dict avec asdict()
#   - Sérialisez la liste en JSON dans le fichier indiqué
#   - Encodage UTF-8, indent=2, default=str pour les dates
#   - Créez le dossier parent si nécessaire (parents=True)

def save_tasks(tasks: list, filepath: str) -> None:
    # TODO
    raise NotImplementedError("À implémenter")


# ═══════════════════════════════════════════════════════════
# Exercice 4 — Désérialisation et filtrage
# ═══════════════════════════════════════════════════════════
# TODO : Écrivez load_in_progress(filepath) qui :
#   - Charge le fichier JSON (retourne [] si absent)
#   - Filtre les entrées où statut == "in_progress"
#   - Affiche chaque tâche filtrée avec print()
#   - Retourne la liste filtrée (list[dict])

def load_in_progress(filepath: str) -> list:
    # TODO
    raise NotImplementedError("À implémenter")


# ═══════════════════════════════════════════════════════════
# Exercice 5 — Exception personnalisée
# ═══════════════════════════════════════════════════════════
# TODO : Créez la classe TaskNotFoundError(Exception) qui :
#   - Reçoit task_id : int en paramètre
#   - Stocke task_id comme attribut d'instance
#   - Message : "Tâche #<id> introuvable"
#
# TODO : Écrivez get_task_by_id(tasks, task_id) qui :
#   - Parcourt tasks (list[Task])
#   - Retourne la tâche si trouvée
#   - Lève TaskNotFoundError si absente

# TODO : class TaskNotFoundError ...

def get_task_by_id(tasks: list, task_id: int):
    # TODO
    raise NotImplementedError("À implémenter")


# ═══════════════════════════════════════════════════════════
# Exercice 6 — Générateur de pagination
# ═══════════════════════════════════════════════════════════
# TODO : Écrivez le générateur paginate(items, page, size)
#   - page  : int (commence à 1)
#   - size  : int (nombre d'items par page, défaut : 10)
#   - yield la sous-liste correspondant à la page demandée
#   - Si la page n'existe pas, yield une liste vide

def paginate(items: list, page: int, size: int = 10) -> Iterator:
    # TODO
    raise NotImplementedError("À implémenter")


# ═══════════════════════════════════════════════════════════
# Tests manuels
# ═══════════════════════════════════════════════════════════
if __name__ == "__main__":
    print("=== Exercice 1 : Task dataclass ===")
    # Décommentez après avoir implémenté
    # t1 = Task(1, "Corriger le bug", statut="in_progress", priorite="high")
    # t2 = Task(2, "Écrire les tests")
    # print(t1)
    # print(t1.est_terminee())  # False

    print("\n=== Exercice 2 : filter_tasks ===")
    # tasks = [t1, t2]
    # en_cours = filter_tasks(tasks, "in_progress")
    # print(f"En cours : {len(en_cours)} tâche(s)")

    print("\n=== Exercice 3 : save_tasks ===")
    # save_tasks(tasks, "data/tasks.json")
    # print("Sauvegardé dans data/tasks.json")

    print("\n=== Exercice 4 : load_in_progress ===")
    # results = load_in_progress("data/tasks.json")
    # print(f"{len(results)} tâche(s) en cours")

    print("\n=== Exercice 5 : TaskNotFoundError ===")
    # try:
    #     get_task_by_id(tasks, 999)
    # except TaskNotFoundError as e:
    #     print(e)

    print("\n=== Exercice 6 : paginate ===")
    # items = list(range(1, 26))  # 25 éléments
    # for page in paginate(items, page=2, size=10):
    #     print(f"Page 2 : {page}")
