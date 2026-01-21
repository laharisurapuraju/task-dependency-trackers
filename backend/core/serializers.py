from rest_framework import serializers
from .models import Task, TaskDependency


class TaskSerializer(serializers.ModelSerializer):
    dependencies = serializers.SerializerMethodField()

    class Meta:
        model = Task
        fields = [
            'id',
            'title',
            'description',
            'status',
            'dependencies',
            'created_at',
            'updated_at'
        ]

    def get_dependencies(self, obj):
        deps = TaskDependency.objects.filter(task=obj)
        return [d.depends_on_id for d in deps]
