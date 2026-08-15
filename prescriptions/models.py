from django.db import models
from users.models import UserAccount
from clinics.models import Doctor

class Prescription(models.Model):
    STATUS_CHOICES = [
        ('open', 'Open'),
        ('closed', 'Closed'),
    ]

    id = models.CharField(max_length=50, primary_key=True)
    code = models.CharField(max_length=50, unique=True) # e.g. RX-78945
    patient = models.ForeignKey(UserAccount, on_delete=models.CASCADE, related_name='prescriptions', null=True, blank=True)
    patient_id_str = models.CharField(max_length=50, blank=True, default='')
    patient_name = models.CharField(max_length=200)
    doctor = models.ForeignKey(Doctor, on_delete=models.SET_NULL, null=True, blank=True, related_name='prescriptions')
    doctor_name = models.CharField(max_length=200)
    clinic_name = models.CharField(max_length=255)
    diagnosis = models.TextField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='open')
    issued_at = models.DateTimeField(auto_now_add=True)
    dispensed_at = models.DateTimeField(null=True, blank=True)
    dispensed_by = models.CharField(max_length=200, blank=True, null=True)

    def __str__(self):
        return f"{self.code} - {self.patient_name} ({self.status})"


class PrescriptionItem(models.Model):
    prescription = models.ForeignKey(Prescription, on_delete=models.CASCADE, related_name='items')
    name = models.CharField(max_length=255)
    dosage = models.CharField(max_length=255)
    count = models.CharField(max_length=100, default='1 quti')
    duration = models.CharField(max_length=100, default='7 kun')

    def __str__(self):
        return f"{self.name} ({self.dosage})"
