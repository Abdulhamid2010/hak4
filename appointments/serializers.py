from rest_framework import serializers
from .models import AppointmentRecord

class AppointmentRecordSerializer(serializers.ModelSerializer):
    patient_id = serializers.SerializerMethodField()

    class Meta:
        model = AppointmentRecord
        fields = '__all__'

    def get_patient_id(self, obj):
        return obj.patient_id_str or (obj.patient.id if obj.patient else '')
