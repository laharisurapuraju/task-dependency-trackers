from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Task, TaskDependency
from .serializers import TaskSerializer
from .utils import detect_cycle


@api_view(['GET', 'POST'])
def tasks(request):
    if request.method == 'GET':
        all_tasks = Task.objects.all()
        serializer = TaskSerializer(all_tasks, many=True)
        return Response(serializer.data)

    if request.method == 'POST':
        serializer = TaskSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)


@api_view(['PATCH'])
def update_task(request, task_id):
    task = Task.objects.get(id=task_id)
    serializer = TaskSerializer(task, data=request.data, partial=True)
    serializer.is_valid(raise_exception=True)
    serializer.save()
    return Response(serializer.data)


@api_view(['POST'])
def add_dependency(request, task_id):
    depends_on_id = request.data.get('depends_on_id')

    if task_id == depends_on_id:
        return Response(
            {"error": "Task cannot depend on itself"},
            status=400
        )

    # Build graph
    edges = TaskDependency.objects.all()
    graph = {}

    for edge in edges:
        graph.setdefault(edge.task_id, []).append(edge.depends_on_id)

    graph.setdefault(task_id, []).append(depends_on_id)

    # Detect circular dependency
    cycle = detect_cycle(task_id, graph)
    if cycle:
        return Response(
            {
                "error": "Circular dependency detected",
                "path": cycle
            },
            status=400
        )

    TaskDependency.objects.create(
        task_id=task_id,
        depends_on_id=depends_on_id
    )

    return Response({"message": "Dependency added successfully"})
