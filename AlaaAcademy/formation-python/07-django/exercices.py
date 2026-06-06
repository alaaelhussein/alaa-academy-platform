"""Module 07 — Django & DRF : Exercices."""
from __future__ import annotations

# ─────────────────────────────────────────────────────────────
# EXERCICE 1 : Modèles Task + Project Django
# ─────────────────────────────────────────────────────────────
# TODO 1 : Créez les modèles Django dans un fichier models.py :
#   - Project : title (CharField 200), description (TextField, blank=True),
#               owner (FK→User), created_at (auto_now_add=True)
#   - Task : title (CharField 200), content (TextField, blank=True),
#            project (FK→Project, related_name="tasks"),
#            assignee (FK→User, null=True, blank=True),
#            status (CharField avec TextChoices : todo/in_progress/done/cancelled),
#            due_date (DateTimeField, null=True, blank=True),
#            created_at (auto_now_add=True), updated_at (auto_now=True)
#   Ajoutez class Meta : ordering = ["-created_at"] pour Task
#   Ajoutez __str__ sur chaque modèle
#
# Votre code ici :


# ─────────────────────────────────────────────────────────────
# EXERCICE 2 : TaskSerializer
# ─────────────────────────────────────────────────────────────
# TODO 2 : Créez `TaskSerializer(ModelSerializer)` :
#   - Champs : id, title, content, status, assignee_name (read_only, source=assignee.username),
#              project (PrimaryKeyRelatedField, queryset=Project.objects.all()),
#              due_date, created_at
#   - Validator validate_title : au moins 5 caractères, strip()
#   - Validator validate : si status=="done" et due_date est None,
#     lever ValidationError("Une tâche done doit avoir une due_date")
#   - Dans create() : injecter assignee = self.context["request"].user si non fourni
#
# Votre code ici :


# ─────────────────────────────────────────────────────────────
# EXERCICE 3 : TaskViewSet
# ─────────────────────────────────────────────────────────────
# TODO 3 : Créez `TaskViewSet(ModelViewSet)` :
#   - serializer_class = TaskSerializer
#   - permission_classes = [IsAuthenticatedOrReadOnly]
#   - get_queryset() : filtre par project si "project" est dans les query params
#     Utilise select_related("assignee", "project")
#   - Surcharge perform_create() : injecte assignee = request.user
#
# Votre code ici :


# ─────────────────────────────────────────────────────────────
# EXERCICE 4 : Action @done
# ─────────────────────────────────────────────────────────────
# TODO 4 : Ajoutez dans TaskViewSet une action personnalisée :
#   @action(detail=True, methods=["post"])
#   def done(self, request, pk=None) :
#     - Récupère la tâche (get_object())
#     - Si déjà "done" → retourne 400 avec "Tâche déjà terminée"
#     - Sinon : met à jour status="done", due_date=timezone.now()
#     - Retourne le serializer de la tâche mise à jour avec status 200
#
# Votre code ici :


# ─────────────────────────────────────────────────────────────
# EXERCICE 5 : Query annotée
# ─────────────────────────────────────────────────────────────
# TODO 5 : Créez une fonction `get_project_stats(project_id)` qui retourne :
#   {
#     "project_id": int,
#     "total_tasks": int,
#     "done_tasks": int,
#     "in_progress_tasks": int,
#     "todo_tasks": int,
#     "completion_rate": float,
#   }
#   En UNE SEULE requête Django avec .aggregate() et Count(filter=Q(...))
#
# Votre code ici :
