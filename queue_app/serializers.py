from rest_framework import serializers
from .models import QueueTicket

class QueueTicketSerializer(serializers.ModelSerializer):
    patient_id = serializers.SerializerMethodField()
    doctor_id = serializers.SerializerMethodField()
    clinic_id = serializers.SerializerMethodField()

    class Meta:
        model = QueueTicket
        fields = '__all__'

    def get_patient_id(self, obj):
        return obj.patient_id_str or (obj.patient.id if obj.patient else '')

    def get_doctor_id(self, obj):
        return obj.doctor_id_str or (obj.doctor.id if obj.doctor else '')

    def get_clinic_id(self, obj):
        return obj.clinic_id_str or (obj.clinic.id if obj.clinic else '')
