from django.db import models
from users.models import UserAccount

class Clinic(models.Model):
    id = models.CharField(max_length=50, primary_key=True)
    name = models.CharField(max_length=255)
    type = models.CharField(max_length=50, default='Davlat')
    district = models.CharField(max_length=100)
    address = models.CharField(max_length=255)
    working_hours = models.CharField(max_length=100, default='08:00 - 18:00')
    phone = models.CharField(max_length=50)
    rating = models.FloatField(default=4.8)
    doctors_count = models.IntegerField(default=20)
    image = models.TextField(blank=True, default='')
    latitude = models.FloatField(default=41.311151)
    longitude = models.FloatField(default=69.279737)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} ({self.district})"


class Doctor(models.Model):
    id = models.CharField(max_length=50, primary_key=True)
    user = models.ForeignKey(UserAccount, on_delete=models.SET_NULL, null=True, blank=True, related_name='doctor_profiles')
    clinic = models.ForeignKey(Clinic, on_delete=models.CASCADE, related_name='doctors')
    full_name = models.CharField(max_length=200)
    specialty = models.CharField(max_length=150)
    experience_years = models.IntegerField(default=10)
    rating = models.FloatField(default=4.9)
    room_number = models.CharField(max_length=100)
    status = models.CharField(max_length=50, default='active')
    avg_consult_minutes = models.IntegerField(default=12)
    service_type = models.CharField(max_length=50, default='doctor')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.full_name} - {self.specialty} ({self.clinic.name})"
