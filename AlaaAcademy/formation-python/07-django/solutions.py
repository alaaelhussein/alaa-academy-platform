"""Module 07 — Django & DRF : Solutions.

Ces solutions supposent un projet Django avec l'app 'taskapi'.
Copiez chaque section dans le fichier approprié.
"""
from __future__ import annotations

# ─────────────────────────────────────────────────────────────
# SOLUTION 1 : Modèles Task + Project
# ─────────────────────────────────────────────────────────────
# → Fichier : taskapi/models.py

MODELS_PY = '''
from __future__ import annotations

from django.contrib.auth.models import User
from django.db import models


class Project(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    owner = models.ForeignKey(User, on_delete=models.CASCADE, related_name="projects")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return self.title


class Task(models.Model):
    class Status(models.TextChoices):
        TODO = "todo", "À faire"
        IN_PROGRESS = "in_progress", "En cours"
        DONE = "done", "Terminée"
        CANCELLED = "cancelled", "Annulée"

    title = models.CharField(max_length=200)
    content = models.TextField(blank=True)
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name="tasks")
    # Pourquoi null=True sur assignee : une tâche peut être non assignée
    assignee = models.ForeignKey(
        User, on_delete=models.SET_NULL, null=True, blank=True, related_name="tasks"
    )
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.TODO)
    due_date = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]
        indexes = [
            models.Index(fields=["project", "status"]),
        ]

    def __str__(self) -> str:
        return f"{self.title} [{self.status}]"
'''

# ─────────────────────────────────────────────────────────────
# SOLUTION 2 : TaskSerializer
# ─────────────────────────────────────────────────────────────
# → Fichier : taskapi/serializers.py

SERIALIZERS_PY = '''
from __future__ import annotations

from rest_framework import serializers

from .models import Project, Task


class TaskSerializer(serializers.ModelSerializer):
    # Pourquoi source="assignee.username" : retourne le nom lisible plutôt que l\'ID
    assignee_name = serializers.CharField(source="assignee.username", read_only=True)

    class Meta:
        model = Task
        fields = [
            "id", "title", "content", "status", "project",
            "assignee_name", "due_date", "created_at",
        ]
        read_only_fields = ["created_at"]

    def validate_title(self, value: str) -> str:
        # Pourquoi strip() : normaliser avant de vérifier la longueur
        value = value.strip()
        if len(value) < 5:
            raise serializers.ValidationError("Titre trop court (min 5 caractères)")
        return value

    def validate(self, attrs: dict) -> dict:
        # Pourquoi validate() et non validate_due_date : règle inter-champs
        if attrs.get("status") == "done" and not attrs.get("due_date"):
            raise serializers.ValidationError(
                {"due_date": "Une tâche done doit avoir une date d\'échéance"}
            )
        return attrs

    def create(self, validated_data: dict) -> Task:
        # Injecter l\'utilisateur courant si non fourni
        if "assignee" not in validated_data:
            validated_data["assignee"] = self.context["request"].user
        return super().create(validated_data)
'''

# ─────────────────────────────────────────────────────────────
# SOLUTION 3 + 4 : TaskViewSet avec action @done
# ─────────────────────────────────────────────────────────────
# → Fichier : taskapi/views.py

VIEWS_PY = '''
from __future__ import annotations

from django.db.models import Count, Q
from django.utils import timezone
from rest_framework import status, viewsets
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.permissions import IsAuthenticatedOrReadOnly, AllowAny
from rest_framework.request import Request
from rest_framework.response import Response

from .models import Project, Task
from .serializers import TaskSerializer


class TaskViewSet(viewsets.ModelViewSet):
    serializer_class = TaskSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        # Pourquoi select_related : évite N+1 sur assignee et project
        qs = Task.objects.select_related("assignee", "project")
        project_id = self.request.query_params.get("project")
        if project_id:
            qs = qs.filter(project_id=project_id)
        return qs

    def perform_create(self, serializer: TaskSerializer) -> None:
        serializer.save(assignee=self.request.user)

    # SOLUTION 4 : Action @done
    @action(detail=True, methods=["post"])
    def done(self, request: Request, pk: int = None) -> Response:
        task = self.get_object()
        if task.status == Task.Status.DONE:
            return Response({"detail": "Tâche déjà terminée"}, status=400)
        # Pourquoi timezone.now() et non datetime.now() : respecte le fuseau horaire Django
        task.status = Task.Status.DONE
        task.due_date = timezone.now()
        task.save()
        return Response(self.get_serializer(task).data)


# SOLUTION 5 : Query annotée
@api_view(["GET"])
def project_stats(request: Request, project_id: int) -> Response:
    # Pourquoi .aggregate() avec filter=Q : une seule requête SQL avec CASE WHEN
    from .models import Project
    if not Project.objects.filter(pk=project_id).exists():
        return Response({"error": "Projet introuvable"}, status=404)

    stats = Task.objects.filter(project_id=project_id).aggregate(
        total_tasks=Count("id"),
        done_tasks=Count("id", filter=Q(status="done")),
        in_progress_tasks=Count("id", filter=Q(status="in_progress")),
        todo_tasks=Count("id", filter=Q(status="todo")),
    )
    total = stats["total_tasks"] or 0
    done = stats["done_tasks"] or 0
    stats["project_id"] = project_id
    stats["completion_rate"] = round(done / max(total, 1) * 100, 1)
    return Response(stats)
'''

# ─────────────────────────────────────────────────────────────
# Afficher les solutions
# ─────────────────────────────────────────────────────────────
if __name__ == "__main__":
    print("=== models.py ===")
    print(MODELS_PY)
    print("=== serializers.py ===")
    print(SERIALIZERS_PY)
    print("=== views.py ===")
    print(VIEWS_PY)
