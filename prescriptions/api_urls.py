from django.urls import path
from .views import get_patient_prescriptions_view, verify_prescription_view, close_prescription_view

urlpatterns = [
    path('patient/<str:patient_id>', get_patient_prescriptions_view, name='patient_prescriptions'),
    path('<str:code>/verify', verify_prescription_view, name='verify_prescription'),
    path('<str:code>/close', close_prescription_view, name='close_prescription'),
]
