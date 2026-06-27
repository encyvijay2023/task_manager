from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import TaskViewSet, test_view

router = DefaultRouter()
router.register(r"tasks", TaskViewSet, basename="task")

urlpatterns = [
    path("test/", test_view),
    path("", include(router.urls)),
]