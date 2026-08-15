from django.contrib import admin
from .models import AppointmentRecord

@admin.register(AppointmentRecord)
class AppointmentRecordAdmin(admin.ModelAdmin):
    list_display = ('id', 'patient_id_str', 'doctor_name', 'clinic_name', 'specialty', 'diagnosis', 'prescription_code', 'date')
    list_filter = ('specialty', 'clinic_name')
    search_fields = ('doctor_name', 'diagnosis', 'patient_id_str', 'prescription_code')
