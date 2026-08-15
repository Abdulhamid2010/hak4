from django.urls import path
from .views import (
    create_ticket_view,
    get_ticket_by_id_view,
    get_patient_tickets_view,
    get_doctor_queue_view,
    call_patient_view,
    start_consultation_view,
    complete_consultation_view,
    cancel_ticket_view,
    get_live_queue_view
)

urlpatterns = [
    path('tickets', create_ticket_view, name='create_ticket'),
    path('tickets/<str:pk>', get_ticket_by_id_view, name='get_ticket_by_id'),
    path('tickets/<str:ticket_id>/call', call_patient_view, name='call_patient'),
    path('tickets/<str:ticket_id>/start', start_consultation_view, name='start_consultation'),
    path('tickets/<str:ticket_id>/complete', complete_consultation_view, name='complete_consultation'),
    path('tickets/<str:ticket_id>/cancel', cancel_ticket_view, name='cancel_ticket'),
    path('patient/<str:patient_id>', get_patient_tickets_view, name='patient_tickets'),
    path('doctor/<str:doctor_id>', get_doctor_queue_view, name='doctor_queue'),
    path('live', get_live_queue_view, name='live_queue'),
    path('live/<str:clinic_id>', get_live_queue_view, name='live_queue_clinic'),
]
