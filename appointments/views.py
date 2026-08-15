from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status
import random
from .models import AppointmentRecord
from .serializers import AppointmentRecordSerializer

@api_view(['GET'])
@permission_classes([AllowAny])
def get_patient_records_view(request, patient_id):
    records = AppointmentRecord.objects.filter(
        patient_id_str=patient_id
    ).order_by('-date') | AppointmentRecord.objects.filter(
        patient__id=patient_id
    ).order_by('-date')

    serialized = AppointmentRecordSerializer(records.distinct(), many=True).data
    return Response({
        'success': True,
        'records': serialized,
        'count': len(serialized)
    })

@api_view(['POST'])
@permission_classes([AllowAny])
def create_record_view(request):
    data = request.data
    rec = AppointmentRecord.objects.create(
        id=f"rec-{random.randint(1000, 9999)}",
        patient_id_str=data.get('patient_id', 'u-patient-1'),
        doctor_name=data.get('doctor_name', 'Dr. Nigora Rahimova'),
        clinic_name=data.get('clinic_name', 'Yunusobod 7-son Markaziy Poliklinika'),
        specialty=data.get('specialty', 'Terapevt'),
        diagnosis=data.get('diagnosis', 'Tibbiy ko\'rik'),
        symptoms=data.get('symptoms', ''),
        doctor_notes=data.get('doctor_notes', ''),
        prescription_code=data.get('prescription_code'),
        lab_results=data.get('lab_results', '')
    )
    serialized = AppointmentRecordSerializer(rec).data
    return Response({
        'success': True,
        'record': serialized,
        **serialized
    }, status=status.HTTP_201_CREATED)
