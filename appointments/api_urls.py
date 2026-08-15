from django.urls import path
from .views import get_patient_records_view, create_record_view

urlpatterns = [
    path('patient/<str:patient_id>', get_patient_records_view, name='patient_records'),
    path('create', create_record_view, name='create_record'),
]
