from django.contrib import admin
from .models import Prescription, PrescriptionItem

class PrescriptionItemInline(admin.TabularInline):
    model = PrescriptionItem
    extra = 1

@admin.register(Prescription)
class PrescriptionAdmin(admin.ModelAdmin):
    list_display = ('code', 'patient_name', 'doctor_name', 'clinic_name', 'status', 'issued_at', 'dispensed_at', 'dispensed_by')
    list_filter = ('status', 'clinic_name')
    search_fields = ('code', 'patient_name', 'doctor_name', 'diagnosis')
    inlines = [PrescriptionItemInline]

@admin.register(PrescriptionItem)
class PrescriptionItemAdmin(admin.ModelAdmin):
    list_display = ('name', 'prescription', 'dosage', 'count', 'duration')
    search_fields = ('name', 'prescription__code')
