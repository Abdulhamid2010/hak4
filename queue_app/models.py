from django.db import models
from users.models import UserAccount
from clinics.models import Clinic, Doctor

class QueueTicket(models.Model):
    STATUS_CHOICES = [
        ('waiting', 'Waiting'),
        ('called', 'Called'),
        ('in_progress', 'In Progress'),
        ('done', 'Done'),
        ('cancelled', 'Cancelled'),
    ]

    id = models.CharField(max_length=50, primary_key=True)
    ticket_number = models.CharField(max_length=20)
    patient = models.ForeignKey(UserAccount, on_delete=models.CASCADE, related_name='tickets', null=True, blank=True)
    patient_id_str = models.CharField(max_length=50, blank=True, default='')
    patient_name = models.CharField(max_length=200)
    patient_phone = models.CharField(max_length=50, blank=True, default='')
    doctor = models.ForeignKey(Doctor, on_delete=models.CASCADE, related_name='tickets', null=True, blank=True)
    doctor_id_str = models.CharField(max_length=50, blank=True, default='')
    doctor_name = models.CharField(max_length=200)
    specialty = models.CharField(max_length=150)
    clinic = models.ForeignKey(Clinic, on_delete=models.CASCADE, related_name='tickets', null=True, blank=True)
    clinic_id_str = models.CharField(max_length=50, blank=True, default='')
    room_number = models.CharField(max_length=100)
    status = models.CharField(max_length=50, choices=STATUS_CHOICES, default='waiting')
    queue_position = models.IntegerField(default=1)
    estimated_wait_minutes = models.IntegerField(default=10)
    notes = models.TextField(blank=True, default='')
    service_type = models.CharField(max_length=50, default='doctor')
    created_at = models.DateTimeField(auto_now_add=True)
    called_at = models.DateTimeField(null=True, blank=True)
    completed_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return f"{self.ticket_number} - {self.patient_name} -> {self.doctor_name} ({self.status})"
