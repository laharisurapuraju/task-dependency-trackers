from django.urls import path
from .views import tasks, update_task, add_dependency

urlpatterns = [
    path('tasks/', tasks),
    path('tasks/<int:task_id>/', update_task),
    path('tasks/<int:task_id>/dependencies/', add_dependency),
]
