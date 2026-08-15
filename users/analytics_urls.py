from django.urls import path
from .analytics_views import analytics_summary_view, reset_demo_data_view

urlpatterns = [
    path('summary', analytics_summary_view, name='analytics_summary'),
    path('reset', reset_demo_data_view, name='analytics_reset'),
]
