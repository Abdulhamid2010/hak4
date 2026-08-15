from django.db import models
from users.models import UserAccount
from clinics.models import Doctor

class AppointmentRecord(models.Model):
    id = models.CharField(max_length=50, primary_key=True)
    patient = models.ForeignKey(UserAccount, on_delete=models.CASCADE, related_name='appointment_records', null=True, blank=True)
    patient_id_str = models.CharField(max_length=50, blank=True, default='')
    doctor = models.ForeignKey(Doctor, on_delete=models.SET_NULL, null=True, blank=True, related_name='appointment_records')
    doctor_name = models.CharField(max_length=200)
    clinic_name = models.CharField(max_length=255)
    specialty = models.CharField(max_length=150)
    date = models.DateTimeField(auto_now_add=True)
    diagnosis = models.TextField()
    symptoms = models.TextField(blank=True, default='')
    doctor_notes = models.TextField(blank=True, default='')
    prescription_code = models.CharField(max_length=50, blank=True, null=True)
    lab_results = models.TextField(blank=True, default='')

    def __str__(self):
        return f"{self.doctor_name} -> {self.diagnosis} ({self.date.strftime('%Y-%m-%d')})"
