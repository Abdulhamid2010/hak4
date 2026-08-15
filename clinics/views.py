from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status
from django.db.models import Q
from .models import Clinic, Doctor
from .serializers import ClinicSerializer, DoctorSerializer

@api_view(['GET'])
@permission_classes([AllowAny])
def clinics_list_view(request):
    search = request.query_params.get('search', '')
    district = request.query_params.get('district', '')
    clinic_type = request.query_params.get('type', '')

    queryset = Clinic.objects.all()

    if search:
        queryset = queryset.filter(Q(name__icontains=search) | Q(address__icontains=search))
    if district and district != 'Barchasi':
        queryset = queryset.filter(district__iexact=district)
    if clinic_type and clinic_type != 'Barchasi':
        queryset = queryset.filter(type__iexact=clinic_type)

    serializer = ClinicSerializer(queryset, many=True)
    return Response({
        'success': True,
        'clinics': serializer.data,
        'count': len(serializer.data)
    })

@api_view(['GET'])
@permission_classes([AllowAny])
def clinic_detail_view(request, pk):
    clinic = Clinic.objects.filter(id=pk).first()
    if not clinic:
        return Response({'success': False, 'message': 'Klinika topilmadi'}, status=status.HTTP_404_NOT_FOUND)
    serializer = ClinicSerializer(clinic)
    return Response({
        'success': True,
        'clinic': serializer.data,
        **serializer.data
    })

@api_view(['GET'])
@permission_classes([AllowAny])
def doctors_list_view(request):
    clinic_id = request.query_params.get('clinic_id', '')
    specialty = request.query_params.get('specialty', '')
    service_type = request.query_params.get('service_type', '')

    queryset = Doctor.objects.all()

    if clinic_id:
        queryset = queryset.filter(clinic_id=clinic_id)
    if specialty and specialty != 'Barchasi':
        queryset = queryset.filter(specialty__icontains=specialty)
    if service_type and service_type != 'Barchasi':
        queryset = queryset.filter(service_type=service_type)

    serializer = DoctorSerializer(queryset, many=True)
    return Response({
        'success': True,
        'doctors': serializer.data,
        'count': len(serializer.data)
    })

@api_view(['GET'])
@permission_classes([AllowAny])
def clinic_doctors_view(request, clinic_id):
    doctors = Doctor.objects.filter(clinic_id=clinic_id)
    serializer = DoctorSerializer(doctors, many=True)
    return Response({
        'success': True,
        'doctors': serializer.data,
        'count': len(serializer.data)
    })
