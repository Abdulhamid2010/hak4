from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status
from django.utils import timezone
import random
from .models import QueueTicket
from .serializers import QueueTicketSerializer
from clinics.models import Clinic, Doctor
from users.models import UserAccount, Notification
from appointments.models import AppointmentRecord
from prescriptions.models import Prescription, PrescriptionItem

def generate_ticket_number(doctor):
    prefix = 'A'
    if doctor:
        if doctor.service_type == 'lab':
            prefix = 'L'
        elif 'terapevt' in doctor.specialty.lower():
            prefix = 'B'
        elif 'pediatr' in doctor.specialty.lower():
            prefix = 'P'
        elif 'nevro' in doctor.specialty.lower():
            prefix = 'N'
        elif 'oftalm' in doctor.specialty.lower() or 'lor' in doctor.specialty.lower():
            prefix = 'S'
    
    count = QueueTicket.objects.filter(ticket_number__startswith=prefix).count() + 1
    return f"{prefix}-{count:03d}"

@api_view(['POST'])
@permission_classes([AllowAny])
def create_ticket_view(request):
    data = request.data
    patient_id = data.get('patient_id') or 'u-patient-1'
    doctor_id = data.get('doctor_id')
    clinic_id = data.get('clinic_id')
    notes = data.get('notes', '')
    service_type = data.get('service_type', 'doctor')

    doctor = Doctor.objects.filter(id=doctor_id).first()
    clinic = Clinic.objects.filter(id=clinic_id).first() if clinic_id else (doctor.clinic if doctor else None)
    patient = UserAccount.objects.filter(id=patient_id).first()

    patient_name = data.get('patient_name') or (patient.full_name if patient else 'Bemor')
    patient_phone = data.get('patient_phone') or (patient.phone if patient else '+998901234567')

    doctor_name = doctor.full_name if doctor else (data.get('doctor_name') or 'Shifokor')
    specialty = doctor.specialty if doctor else (data.get('specialty') or 'Umumiy amaliyot')
    room_number = doctor.room_number if doctor else (data.get('room_number') or '101-xona')
    clinic_name = clinic.name if clinic else 'MedQueue Markaz'

    # Calculate queue position
    waiting_ahead = QueueTicket.objects.filter(
        doctor=doctor,
        status__in=['waiting', 'called', 'in_progress']
    ).count()

    avg_minutes = doctor.avg_consult_minutes if doctor else 10
    queue_pos = waiting_ahead + 1
    est_wait = max(0, waiting_ahead * avg_minutes)

    ticket_id = f"t-{random.randint(1000, 9999)}"
    ticket_num = generate_ticket_number(doctor)

    ticket = QueueTicket.objects.create(
        id=ticket_id,
        ticket_number=ticket_num,
        patient=patient,
        patient_id_str=patient_id,
        patient_name=patient_name,
        patient_phone=patient_phone,
        doctor=doctor,
        doctor_id_str=doctor_id or '',
        doctor_name=doctor_name,
        specialty=specialty,
        clinic=clinic,
        clinic_id_str=clinic.id if clinic else (clinic_id or 'c-1'),
        room_number=room_number,
        status='waiting',
        queue_position=queue_pos,
        estimated_wait_minutes=est_wait,
        notes=notes,
        service_type=service_type
    )

    # Create notification for patient
    if patient:
        Notification.objects.create(
            id=f"notif-{random.randint(1000, 9999)}",
            user=patient,
            title="Elektron navbat olindi! 🎟️",
            message=f"{clinic_name} — {doctor_name} ({specialty}) qabuliga #{ticket_num} navbat olindi. Taxminiy kutish: {est_wait} daqiqa.",
            channel="push"
        )

    serialized = QueueTicketSerializer(ticket).data
    return Response({
        'success': True,
        'ticket': serialized,
        **serialized
    }, status=status.HTTP_201_CREATED)

@api_view(['GET'])
@permission_classes([AllowAny])
def get_ticket_by_id_view(request, pk):
    ticket = QueueTicket.objects.filter(id=pk).first()
    if not ticket:
        ticket = QueueTicket.objects.filter(ticket_number__iexact=pk).first()
    if not ticket:
        return Response({'success': False, 'message': 'Talon topilmadi'}, status=status.HTTP_404_NOT_FOUND)

    # Dynamically update position if waiting
    if ticket.status == 'waiting' and ticket.doctor:
        ahead = QueueTicket.objects.filter(
            doctor=ticket.doctor,
            status__in=['waiting', 'called', 'in_progress'],
            created_at__lt=ticket.created_at
        ).count()
        ticket.queue_position = ahead + 1
        ticket.estimated_wait_minutes = ahead * (ticket.doctor.avg_consult_minutes or 10)
        ticket.save()

    serialized = QueueTicketSerializer(ticket).data
    return Response({
        'success': True,
        'ticket': serialized,
        **serialized
    })

@api_view(['GET'])
@permission_classes([AllowAny])
def get_patient_tickets_view(request, patient_id):
    tickets = QueueTicket.objects.filter(
        patient_id_str=patient_id
    ).order_by('-created_at') | QueueTicket.objects.filter(
        patient__id=patient_id
    ).order_by('-created_at')

    ticket_list = list(tickets.distinct()[:15])
    for t in ticket_list:
        if t.status == 'waiting' and t.doctor:
            ahead = QueueTicket.objects.filter(
                doctor=t.doctor,
                status__in=['waiting', 'called', 'in_progress'],
                created_at__lt=t.created_at
            ).count()
            t.queue_position = ahead + 1
            t.estimated_wait_minutes = ahead * (t.doctor.avg_consult_minutes or 10)
            t.save()

    serialized = QueueTicketSerializer(ticket_list, many=True).data
    return Response({
        'success': True,
        'tickets': serialized,
        'count': len(serialized)
    })

@api_view(['GET'])
@permission_classes([AllowAny])
def get_doctor_queue_view(request, doctor_id):
    doctor = Doctor.objects.filter(id=doctor_id).first()
    tickets = QueueTicket.objects.filter(
        doctor_id_str=doctor_id
    ) | QueueTicket.objects.filter(
        doctor__id=doctor_id
    )
    
    unique_tickets = list(tickets.distinct())
    current_patient = None
    waiting_patients = []
    completed_patients = []

    for t in unique_tickets:
        if t.status in ['called', 'in_progress']:
            if not current_patient or (t.called_at and current_patient.called_at and t.called_at > current_patient.called_at):
                current_patient = t
        elif t.status == 'waiting':
            waiting_patients.append(t)
        elif t.status == 'done':
            completed_patients.append(t)

    # Sort waiting by created_at
    waiting_patients.sort(key=lambda x: x.created_at)
    # Recalculate queue positions
    for idx, w in enumerate(waiting_patients):
        w.queue_position = idx + 1
        w.estimated_wait_minutes = idx * (doctor.avg_consult_minutes if doctor else 10)

    cur_serialized = QueueTicketSerializer(current_patient).data if current_patient else None
    wait_serialized = QueueTicketSerializer(waiting_patients, many=True).data
    done_serialized = QueueTicketSerializer(completed_patients, many=True).data

    return Response({
        'success': True,
        'current_patient': cur_serialized,
        'waiting_patients': wait_serialized,
        'completed_patients': done_serialized,
        'stats': {
            'waiting_count': len(waiting_patients),
            'served_today': len(completed_patients),
            'avg_consult_minutes': doctor.avg_consult_minutes if doctor else 12
        }
    })

@api_view(['POST'])
@permission_classes([AllowAny])
def call_patient_view(request, ticket_id):
    ticket = QueueTicket.objects.filter(id=ticket_id).first()
    if not ticket:
        ticket = QueueTicket.objects.filter(
            doctor_id_str=ticket_id,
            status='waiting'
        ).order_by('created_at').first()

    if not ticket:
        return Response({'success': False, 'message': 'Chaqirish uchun navbatda bemor topilmadi'}, status=status.HTTP_404_NOT_FOUND)

    ticket.status = 'called'
    ticket.called_at = timezone.now()
    ticket.queue_position = 0
    ticket.estimated_wait_minutes = 0
    ticket.save()

    # Create notification for patient
    if ticket.patient:
        Notification.objects.create(
            id=f"notif-{random.randint(1000, 9999)}",
            user=ticket.patient,
            title="Sizning navbatingiz keldi! 🔔",
            message=f"Hurmatli {ticket.patient_name}, {ticket.doctor_name} sizni {ticket.room_number}-xonaga taklif qilmoqda!",
            channel="push"
        )

    serialized = QueueTicketSerializer(ticket).data
    return Response({
        'success': True,
        'ticket': serialized,
        **serialized
    })

@api_view(['POST'])
@permission_classes([AllowAny])
def start_consultation_view(request, ticket_id):
    ticket = QueueTicket.objects.filter(id=ticket_id).first()
    if not ticket:
        return Response({'success': False, 'message': 'Talon topilmadi'}, status=status.HTTP_404_NOT_FOUND)

    ticket.status = 'in_progress'
    ticket.save()
    serialized = QueueTicketSerializer(ticket).data
    return Response({
        'success': True,
        'ticket': serialized,
        **serialized
    })

@api_view(['POST'])
@permission_classes([AllowAny])
def complete_consultation_view(request, ticket_id):
    ticket = QueueTicket.objects.filter(id=ticket_id).first()
    if not ticket:
        return Response({'success': False, 'message': 'Talon topilmadi'}, status=status.HTTP_404_NOT_FOUND)

    ticket.status = 'done'
    ticket.completed_at = timezone.now()
    ticket.save()

    data = request.data or {}
    diagnosis = data.get('diagnosis')
    notes = data.get('notes') or data.get('doctor_notes') or ''
    symptoms = data.get('symptoms', '')
    lab_results = data.get('lab_results', '')
    prescription_items = data.get('prescription_items', [])

    rx_code = None
    # If prescriptions provided, generate E-Prescription
    if prescription_items and len(prescription_items) > 0:
        rx_code = f"RX-{random.randint(10000, 99999)}"
        rx = Prescription.objects.create(
            id=f"rx-{random.randint(1000, 9999)}",
            code=rx_code,
            patient=ticket.patient,
            patient_id_str=ticket.patient_id_str,
            patient_name=ticket.patient_name,
            doctor=ticket.doctor,
            doctor_name=ticket.doctor_name,
            clinic_name=ticket.clinic.name if ticket.clinic else 'MedQueue Markaz',
            diagnosis=diagnosis or 'Qabul yakunlandi',
            status='open'
        )
        for item in prescription_items:
            PrescriptionItem.objects.create(
                prescription=rx,
                name=item.get('name', ''),
                dosage=item.get('dosage', ''),
                count=item.get('count', '1 quti'),
                duration=item.get('duration', '7 kun')
            )

    # Create Medical History Appointment Record
    if diagnosis or notes:
        AppointmentRecord.objects.create(
            id=f"rec-{random.randint(1000, 9999)}",
            patient=ticket.patient,
            patient_id_str=ticket.patient_id_str,
            doctor=ticket.doctor,
            doctor_name=ticket.doctor_name,
            clinic_name=ticket.clinic.name if ticket.clinic else 'MedQueue Markaz',
            specialty=ticket.specialty,
            diagnosis=diagnosis or 'Profilaktik tibbiy ko\'rik',
            symptoms=symptoms or ticket.notes,
            doctor_notes=notes,
            prescription_code=rx_code,
            lab_results=lab_results
        )

    serialized = QueueTicketSerializer(ticket).data
    return Response({
        'success': True,
        'ticket': serialized,
        'prescription_code': rx_code,
        'message': 'Qabul muvaffaqiyatli yakunlandi va tibbiy tarixga kiritildi!'
    })

@api_view(['POST'])
@permission_classes([AllowAny])
def cancel_ticket_view(request, ticket_id):
    ticket = QueueTicket.objects.filter(id=ticket_id).first()
    if not ticket:
        return Response({'success': False, 'message': 'Talon topilmadi'}, status=status.HTTP_404_NOT_FOUND)

    ticket.status = 'cancelled'
    ticket.save()
    serialized = QueueTicketSerializer(ticket).data
    return Response({
        'success': True,
        'ticket': serialized,
        **serialized
    })

@api_view(['GET'])
@permission_classes([AllowAny])
def get_live_queue_view(request, clinic_id=None):
    queryset = QueueTicket.objects.filter(status__in=['called', 'in_progress', 'waiting'])
    if clinic_id:
        queryset = queryset.filter(clinic_id_str=clinic_id) | queryset.filter(clinic__id=clinic_id)

    tickets = queryset.order_by('-called_at', 'created_at')[:20]
    serialized = QueueTicketSerializer(tickets, many=True).data
    return Response({
        'success': True,
        'tickets': serialized
    })
