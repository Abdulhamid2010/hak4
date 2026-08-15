from django.contrib import admin
from .models import QueueTicket

@admin.register(QueueTicket)
class QueueTicketAdmin(admin.ModelAdmin):
    list_display = ('ticket_number', 'patient_name', 'doctor_name', 'specialty', 'room_number', 'status', 'queue_position', 'estimated_wait_minutes', 'created_at')
    list_filter = ('status', 'specialty', 'service_type')
    search_fields = ('ticket_number', 'patient_name', 'patient_phone', 'doctor_name')
