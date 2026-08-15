from rest_framework import serializers
from .models import Clinic, Doctor
from queue_app.models import QueueTicket

class ClinicSerializer(serializers.ModelSerializer):
    doctors_count = serializers.SerializerMethodField()
    waiting_total = serializers.SerializerMethodField()

    class Meta:
        model = Clinic
        fields = '__all__'

    def get_doctors_count(self, obj):
        return obj.doctors.count()

    def get_waiting_total(self, obj):
        return QueueTicket.objects.filter(
            clinic=obj,
            status='waiting'
        ).count() + QueueTicket.objects.filter(
            clinic_id_str=obj.id,
            status='waiting'
        ).count()


class DoctorSerializer(serializers.ModelSerializer):
    clinic_id = serializers.CharField(source='clinic.id', read_only=True)
    clinic_name = serializers.CharField(source='clinic.name', read_only=True)
    district = serializers.CharField(source='clinic.district', read_only=True)
    user_id = serializers.CharField(source='user.id', read_only=True, default='')
    waiting_count = serializers.SerializerMethodField()
    est_wait_minutes = serializers.SerializerMethodField()
    current_patient = serializers.SerializerMethodField()

    class Meta:
        model = Doctor
        fields = '__all__'

    def get_waiting_count(self, obj):
        return QueueTicket.objects.filter(
            doctor=obj,
            status='waiting'
        ).count() + QueueTicket.objects.filter(
            doctor_id_str=obj.id,
            status='waiting'
        ).count()

    def get_est_wait_minutes(self, obj):
        cnt = self.get_waiting_count(obj)
        return max(5, cnt * (obj.avg_consult_minutes or 10))

    def get_current_patient(self, obj):
        ticket = QueueTicket.objects.filter(
            doctor=obj,
            status__in=['called', 'in_progress']
        ).order_by('-called_at', '-created_at').first()

        if not ticket:
            ticket = QueueTicket.objects.filter(
                doctor_id_str=obj.id,
                status__in=['called', 'in_progress']
            ).order_by('-called_at', '-created_at').first()

        if ticket:
            return {
                'id': ticket.id,
                'ticket_number': ticket.ticket_number,
                'patient_name': ticket.patient_name,
                'patient_phone': ticket.patient_phone,
                'status': ticket.status,
                'room_number': ticket.room_number,
                'notes': ticket.notes,
                'created_at': ticket.created_at.isoformat() if ticket.created_at else None,
                'called_at': ticket.called_at.isoformat() if ticket.called_at else None
            }
        return None
