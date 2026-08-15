from django.db import models

class UserAccount(models.Model):
    ROLE_CHOICES = [
        ('PATIENT', 'Patient'),
        ('DOCTOR', 'Doctor'),
        ('CLINIC_ADMIN', 'Clinic Admin'),
        ('PHARMACIST', 'Pharmacist'),
        ('SUPER_ADMIN', 'Super Admin'),
    ]

    id = models.CharField(max_length=50, primary_key=True)
    phone = models.CharField(max_length=30, unique=True)
    full_name = models.CharField(max_length=200)
    role = models.CharField(max_length=30, choices=ROLE_CHOICES, default='PATIENT')
    clinic_id = models.CharField(max_length=50, blank=True, null=True)
    specialty = models.CharField(max_length=150, blank=True, null=True)
    room_number = models.CharField(max_length=50, blank=True, null=True)
    avg_consult_minutes = models.IntegerField(default=10, blank=True, null=True)
    pharmacy_name = models.CharField(max_length=200, blank=True, null=True)
    medcoins = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.full_name} ({self.role})"


class Notification(models.Model):
    id = models.CharField(max_length=50, primary_key=True)
    user = models.ForeignKey(UserAccount, on_delete=models.CASCADE, related_name='notifications')
    title = models.CharField(max_length=255)
    message = models.TextField()
    sent_at = models.DateTimeField(auto_now_add=True)
    read = models.BooleanField(default=False)
    channel = models.CharField(max_length=50, default='push')

    def __str__(self):
        return f"Notif to {self.user.full_name}: {self.title}"


class PlatformSettings(models.Model):
    """Singleton-style platform config editable from Admin panel."""
    id = models.IntegerField(primary_key=True, default=1)
    support_phone = models.CharField(max_length=50, default='+998712345678')
    support_email = models.EmailField(max_length=150, default='support@medqueue.uz', blank=True)
    yandex_maps_api_key = models.CharField(max_length=255, blank=True, default='')
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return 'Platform Settings'

    @classmethod
    def get_solo(cls):
        obj, _ = cls.objects.get_or_create(id=1)
        return obj


class FamilyMember(models.Model):
    id = models.CharField(max_length=50, primary_key=True)
    owner = models.ForeignKey(UserAccount, on_delete=models.CASCADE, related_name='family_members')
    full_name = models.CharField(max_length=200)
    relation = models.CharField(max_length=50, default="Oila a'zosi")
    phone = models.CharField(max_length=30, blank=True, default='')
    birth_year = models.IntegerField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.full_name} ({self.relation})"


class MedCoinLedger(models.Model):
    id = models.CharField(max_length=50, primary_key=True)
    user = models.ForeignKey(UserAccount, on_delete=models.CASCADE, related_name='coin_ledger')
    amount = models.IntegerField()
    reason = models.CharField(max_length=255)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user_id}: {self.amount} — {self.reason}"
