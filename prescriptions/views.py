from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status
from django.utils import timezone
from .models import Prescription, PrescriptionItem
from .serializers import PrescriptionSerializer
from users.models import UserAccount, Notification

@api_view(['GET'])
@permission_classes([AllowAny])
def get_patient_prescriptions_view(request, patient_id):
    prescriptions = Prescription.objects.filter(
        patient_id_str=patient_id
    ).order_by('-issued_at') | Prescription.objects.filter(
        patient__id=patient_id
    ).order_by('-issued_at')
    
    serialized = PrescriptionSerializer(prescriptions.distinct(), many=True).data
    return Response({
        'success': True,
        'prescriptions': serialized,
        'count': len(serialized)
    })

@api_view(['GET'])
@permission_classes([AllowAny])
def verify_prescription_view(request, code):
    rx = Prescription.objects.filter(code__iexact=code.strip()).first()
    if not rx:
        return Response({
            'success': False,
            'message': f"'{code}' raqamli elektron retsept bazadan topilmadi"
        }, status=status.HTTP_404_NOT_FOUND)
    
    serialized = PrescriptionSerializer(rx).data
    return Response({
        'success': True,
        'prescription': serialized,
        **serialized
    })

@api_view(['POST'])
@permission_classes([AllowAny])
def close_prescription_view(request, code):
    rx = Prescription.objects.filter(code__iexact=code.strip()).first()
    if not rx:
        return Response({'success': False, 'message': 'Retsept topilmadi'}, status=status.HTTP_404_NOT_FOUND)

    if rx.status == 'closed':
        return Response({
            'success': False,
            'message': f"Ushbu retsept ({rx.code}) allaqachon dorixonada berilgan ({rx.dispensed_by})!"
        }, status=status.HTTP_400_BAD_REQUEST)

    pharmacy_name = request.data.get('pharmacy_name') or 'Grand Pharm Yunusobod'
    rx.status = 'closed'
    rx.dispensed_at = timezone.now()
    rx.dispensed_by = pharmacy_name
    rx.save()

    # Send notification to patient
    if rx.patient:
        Notification.objects.create(
            id=f"notif-rx-{rx.id}",
            user=rx.patient,
            title="Dori vositalari berildi 💊",
            message=f"{rx.code} raqamli retseptingiz bo'yicha dorilar '{pharmacy_name}' tomonidan muvaffaqiyatli berildi.",
            channel="push"
        )

    serialized = PrescriptionSerializer(rx).data
    return Response({
        'success': True,
        'prescription': serialized,
        'message': f"Retsept muvaffaqiyatli yopildi va dorilar berildi!"
    })
