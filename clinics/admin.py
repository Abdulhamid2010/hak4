from django.contrib import admin
from .models import Clinic, Doctor

@admin.register(Clinic)
class ClinicAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'type', 'district', 'phone', 'rating', 'doctors_count')
    list_filter = ('type', 'district')
    search_fields = ('name', 'address', 'district')

@admin.register(Doctor)
class DoctorAdmin(admin.ModelAdmin):
    list_display = ('id', 'full_name', 'specialty', 'clinic', 'room_number', 'rating', 'experience_years', 'status')
    list_filter = ('specialty', 'clinic', 'status')
    search_fields = ('full_name', 'specialty', 'room_number')
