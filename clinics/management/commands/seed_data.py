import os
from django.core.management.base import BaseCommand
from django.utils import timezone
import datetime
from users.models import UserAccount, Notification, PlatformSettings, FamilyMember, MedCoinLedger
from clinics.models import Clinic, Doctor
from queue_app.models import QueueTicket
from prescriptions.models import Prescription, PrescriptionItem
from appointments.models import AppointmentRecord

def seed_database():
    # Clean up all existing data
    PrescriptionItem.objects.all().delete()
    Prescription.objects.all().delete()
    AppointmentRecord.objects.all().delete()
    QueueTicket.objects.all().delete()
    Doctor.objects.all().delete()
    Clinic.objects.all().delete()
    MedCoinLedger.objects.all().delete()
    FamilyMember.objects.all().delete()
    Notification.objects.all().delete()
    UserAccount.objects.all().delete()
    PlatformSettings.objects.all().delete()

    print("Cleared existing data. Seeding fresh Tashkent MedQueue database...")

    # 1. Create Users
    users_data = [
        {
            "id": "u-patient-1",
            "phone": "+998901234567",
            "full_name": "Azizbek Karimov",
            "role": "PATIENT",
            "medcoins": 120
        },
        {
            "id": "u-patient-2",
            "phone": "+998935551122",
            "full_name": "Zarina Usmonova",
            "role": "PATIENT",
            "medcoins": 40
        },
        {
            "id": "u-doctor-1",
            "phone": "+998909876543",
            "full_name": "Dr. Nigora Rahimova",
            "role": "DOCTOR",
            "clinic_id": "c-1",
            "specialty": "Kardiolog",
            "room_number": "204 (2-qavat)",
            "avg_consult_minutes": 12
        },
        {
            "id": "u-doctor-2",
            "phone": "+998912223344",
            "full_name": "Dr. Jamshid Ergashev",
            "role": "DOCTOR",
            "clinic_id": "c-1",
            "specialty": "Terapevt",
            "room_number": "105 (1-qavat)",
            "avg_consult_minutes": 10
        },
        {
            "id": "u-doctor-3",
            "phone": "+998973334455",
            "full_name": "Dr. Shahnoza Mahmudova",
            "role": "DOCTOR",
            "clinic_id": "c-2",
            "specialty": "Pediatr",
            "room_number": "112 (1-qavat)",
            "avg_consult_minutes": 15
        },
        {
            "id": "u-doctor-4",
            "phone": "+998904445566",
            "full_name": "Dr. Bobur Saidov",
            "role": "DOCTOR",
            "clinic_id": "c-3",
            "specialty": "Nevropatolog",
            "room_number": "308 (3-qavat)",
            "avg_consult_minutes": 15
        },
        {
            "id": "u-doctor-5",
            "phone": "+998937778899",
            "full_name": "Dr. Dilnoza Vohidova",
            "role": "DOCTOR",
            "clinic_id": "c-1",
            "specialty": "Laboratoriya & Tahlil",
            "room_number": "101-Lab (1-qavat)",
            "avg_consult_minutes": 5
        },
        {
            "id": "u-admin-1",
            "phone": "+998931112233",
            "full_name": "Jasur Aliyev (Admin)",
            "role": "CLINIC_ADMIN",
            "clinic_id": "c-1"
        },
        {
            "id": "u-pharmacist-1",
            "phone": "+998944445566",
            "full_name": "Malika Umarova (Grand Pharm)",
            "role": "PHARMACIST",
            "pharmacy_name": "Grand Pharm Yunusobod"
        },
        {
            "id": "u-superadmin-1",
            "phone": "+998990001122",
            "full_name": "Sog'liqni Saqlash Vazirligi Inspeksiyasi",
            "role": "SUPER_ADMIN"
        }
    ]

    user_objs = {}
    for u in users_data:
        user_objs[u['id']] = UserAccount.objects.create(
            id=u['id'],
            phone=u['phone'],
            full_name=u['full_name'],
            role=u['role'],
            clinic_id=u.get('clinic_id'),
            specialty=u.get('specialty'),
            room_number=u.get('room_number'),
            avg_consult_minutes=u.get('avg_consult_minutes', 10),
            pharmacy_name=u.get('pharmacy_name'),
            medcoins=u.get('medcoins', 0)
        )

    # 2. Create Clinics
    clinics_data = [
        {
            "id": "c-1",
            "name": "Yunusobod 7-son Markaziy Poliklinika",
            "type": "Davlat",
            "district": "Yunusobod",
            "address": "Amir Temur shoh ko'chasi, 45-uy",
            "working_hours": "08:00 - 18:00",
            "phone": "+998 71 234-56-78",
            "rating": 4.8,
            "doctors_count": 24,
            "latitude": 41.3648,
            "longitude": 69.2885,
            "image": "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&auto=format&fit=crop&q=80"
        },
        {
            "id": "c-2",
            "name": "Akfa Medline Ko'p Tarmoqli Markazi",
            "type": "Xususiy",
            "district": "Olmazor",
            "address": "Kichik Halka Yo'li, 5A",
            "working_hours": "24/7",
            "phone": "+998 71 203-30-03",
            "rating": 4.9,
            "doctors_count": 48,
            "latitude": 41.3480,
            "longitude": 69.2040,
            "image": "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&auto=format&fit=crop&q=80"
        },
        {
            "id": "c-3",
            "name": "Medion Family Clinic",
            "type": "Xususiy",
            "district": "Shayxontohur",
            "address": "Zulfiyaxonim ko'chasi, 18",
            "working_hours": "08:30 - 20:00",
            "phone": "+998 78 140-00-10",
            "rating": 4.9,
            "doctors_count": 32,
            "latitude": 41.3205,
            "longitude": 69.2410,
            "image": "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&auto=format&fit=crop&q=80"
        },
        {
            "id": "c-4",
            "name": "Respublika Shoshilinch Tibbiy Yordam Markazi (16-GKB)",
            "type": "Davlat",
            "district": "Chilonzor",
            "address": "Farhod ko'chasi, 2-uy",
            "working_hours": "24/7",
            "phone": "+998 71 150-46-00",
            "rating": 4.6,
            "doctors_count": 75,
            "latitude": 41.2850,
            "longitude": 69.2035,
            "image": "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&auto=format&fit=crop&q=80"
        },
        {
            "id": "c-5",
            "name": "Shox Med Hospital",
            "type": "Xususiy",
            "district": "Mirzo Ulug'bek",
            "address": "Buyuk Ipak Yo'li, 105",
            "working_hours": "08:00 - 21:00",
            "phone": "+998 71 200-00-11",
            "rating": 4.7,
            "doctors_count": 40,
            "latitude": 41.3380,
            "longitude": 69.3340,
            "image": "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&auto=format&fit=crop&q=80"
        },
    ]

    clinic_objs = {}
    for c in clinics_data:
        clinic_objs[c['id']] = Clinic.objects.create(
            id=c['id'],
            name=c['name'],
            type=c['type'],
            district=c['district'],
            address=c['address'],
            working_hours=c['working_hours'],
            phone=c['phone'],
            rating=c['rating'],
            doctors_count=c['doctors_count'],
            image=c['image'],
            latitude=c.get('latitude', 41.311151),
            longitude=c.get('longitude', 69.279737),
        )

    # 3. Create Doctors
    doctors_data = [
        {
            "id": "doc-1",
            "user_id": "u-doctor-1",
            "clinic_id": "c-1",
            "full_name": "Dr. Nigora Rahimova",
            "specialty": "Kardiolog",
            "experience_years": 14,
            "rating": 4.9,
            "room_number": "204 (2-qavat)",
            "avg_consult_minutes": 12,
            "service_type": "doctor"
        },
        {
            "id": "doc-2",
            "user_id": "u-doctor-2",
            "clinic_id": "c-1",
            "full_name": "Dr. Jamshid Ergashev",
            "specialty": "Terapevt",
            "experience_years": 9,
            "rating": 4.8,
            "room_number": "105 (1-qavat)",
            "avg_consult_minutes": 10,
            "service_type": "doctor"
        },
        {
            "id": "doc-3",
            "user_id": "u-doctor-3",
            "clinic_id": "c-2",
            "full_name": "Dr. Shahnoza Mahmudova",
            "specialty": "Pediatr",
            "experience_years": 11,
            "rating": 4.95,
            "room_number": "112 (1-qavat)",
            "avg_consult_minutes": 15,
            "service_type": "doctor"
        },
        {
            "id": "doc-4",
            "user_id": "u-doctor-4",
            "clinic_id": "c-3",
            "full_name": "Dr. Bobur Saidov",
            "specialty": "Nevropatolog",
            "experience_years": 16,
            "rating": 4.85,
            "room_number": "308 (3-qavat)",
            "avg_consult_minutes": 15,
            "service_type": "doctor"
        },
        {
            "id": "doc-5",
            "user_id": "u-doctor-5",
            "clinic_id": "c-1",
            "full_name": "Klinik Laboratoriya (Ekspress tahlillar)",
            "specialty": "Laboratoriya & Tahlil",
            "experience_years": 8,
            "rating": 4.9,
            "room_number": "101-Lab (1-qavat)",
            "avg_consult_minutes": 5,
            "service_type": "lab"
        },
        {
            "id": "doc-6",
            "user_id": None,
            "clinic_id": "c-1",
            "full_name": "Dr. Alisher Qodirov",
            "specialty": "LOR (Quloq-Burun-Tomoq)",
            "experience_years": 12,
            "rating": 4.88,
            "room_number": "210 (2-qavat)",
            "avg_consult_minutes": 10,
            "service_type": "doctor"
        },
        {
            "id": "doc-7",
            "user_id": None,
            "clinic_id": "c-2",
            "full_name": "Dr. Gulchehra Ahmedova",
            "specialty": "Oftalmolog (Ko'z shifokori)",
            "experience_years": 15,
            "rating": 4.92,
            "room_number": "220 (2-qavat)",
            "avg_consult_minutes": 12,
            "service_type": "doctor"
        }
    ]

    doctor_objs = {}
    for d in doctors_data:
        user_inst = user_objs.get(d['user_id']) if d.get('user_id') else None
        doctor_objs[d['id']] = Doctor.objects.create(
            id=d['id'],
            user=user_inst,
            clinic=clinic_objs[d['clinic_id']],
            full_name=d['full_name'],
            specialty=d['specialty'],
            experience_years=d['experience_years'],
            rating=d['rating'],
            room_number=d['room_number'],
            status='active',
            avg_consult_minutes=d['avg_consult_minutes'],
            service_type=d['service_type']
        )

    # 4. Create Queue Tickets
    tickets_data = [
        {
            "id": "t-101",
            "ticket_number": "A-012",
            "patient_id": "u-patient-1",
            "patient_name": "Azizbek Karimov",
            "patient_phone": "+998901234567",
            "doctor_id": "doc-1",
            "status": "waiting",
            "queue_position": 1,
            "estimated_wait_minutes": 8,
            "notes": "Yurak qisishi va qon bosimi balandligi",
            "service_type": "doctor"
        },
        {
            "id": "t-100",
            "ticket_number": "A-011",
            "patient_id": "u-patient-2",
            "patient_name": "Zarina Usmonova",
            "patient_phone": "+998935551122",
            "doctor_id": "doc-1",
            "status": "in_progress",
            "queue_position": 0,
            "estimated_wait_minutes": 0,
            "notes": "EKG natijalari bilan ko'rik",
            "service_type": "doctor"
        },
        {
            "id": "t-102",
            "ticket_number": "A-013",
            "patient_id": "u-patient-3",
            "patient_name": "Rustam Mirzayev",
            "patient_phone": "+998909998877",
            "doctor_id": "doc-1",
            "status": "waiting",
            "queue_position": 2,
            "estimated_wait_minutes": 20,
            "notes": "Rejali ko'rik",
            "service_type": "doctor"
        },
        {
            "id": "t-201",
            "ticket_number": "B-005",
            "patient_id": "u-patient-4",
            "patient_name": "Dilshod Akramov",
            "patient_phone": "+998917773322",
            "doctor_id": "doc-2",
            "status": "waiting",
            "queue_position": 1,
            "estimated_wait_minutes": 5,
            "notes": "Mavsumiy shamollash",
            "service_type": "doctor"
        },
        {
            "id": "t-301",
            "ticket_number": "L-042",
            "patient_id": "u-patient-1",
            "patient_name": "Azizbek Karimov",
            "patient_phone": "+998901234567",
            "doctor_id": "doc-5",
            "status": "done",
            "queue_position": 0,
            "estimated_wait_minutes": 0,
            "notes": "Umumiy qon tahlili (OAK)",
            "service_type": "lab"
        }
    ]

    for t in tickets_data:
        doc = doctor_objs.get(t['doctor_id'])
        pat = user_objs.get(t['patient_id'])
        QueueTicket.objects.create(
            id=t['id'],
            ticket_number=t['ticket_number'],
            patient=pat,
            patient_id_str=t['patient_id'],
            patient_name=t['patient_name'],
            patient_phone=t['patient_phone'],
            doctor=doc,
            doctor_id_str=t['doctor_id'],
            doctor_name=doc.full_name if doc else 'Shifokor',
            specialty=doc.specialty if doc else 'Kardiolog',
            clinic=doc.clinic if doc else clinic_objs['c-1'],
            clinic_id_str=doc.clinic.id if doc else 'c-1',
            room_number=doc.room_number if doc else '204',
            status=t['status'],
            queue_position=t['queue_position'],
            estimated_wait_minutes=t['estimated_wait_minutes'],
            notes=t['notes'],
            service_type=t['service_type']
        )

    # 5. Create Prescriptions
    rx1 = Prescription.objects.create(
        id="rx-1",
        code="RX-78945",
        patient=user_objs['u-patient-1'],
        patient_id_str="u-patient-1",
        patient_name="Azizbek Karimov",
        doctor=doctor_objs['doc-1'],
        doctor_name="Dr. Nigora Rahimova",
        clinic_name="Yunusobod 7-son Markaziy Poliklinika",
        diagnosis="I-darajali Gipertoniya kasalligi",
        status="open"
    )
    PrescriptionItem.objects.create(prescription=rx1, name="Amlodipin 5mg", dosage="Kuniga 1 mahal ertalab", count="30 dona", duration="1 oy")
    PrescriptionItem.objects.create(prescription=rx1, name="Kardiomagnil 75mg", dosage="Kuniga 1 mahal kechqurun", count="30 dona", duration="1 oy")
    PrescriptionItem.objects.create(prescription=rx1, name="Magnerot 500mg", dosage="Kuniga 2 mahal", count="50 dona", duration="25 kun")

    rx2 = Prescription.objects.create(
        id="rx-2",
        code="RX-91240",
        patient=user_objs['u-patient-2'],
        patient_id_str="u-patient-2",
        patient_name="Zarina Usmonova",
        doctor=doctor_objs['doc-2'],
        doctor_name="Dr. Jamshid Ergashev",
        clinic_name="Yunusobod 7-son Markaziy Poliklinika",
        diagnosis="O'tkir bronxit",
        status="closed",
        dispensed_at=timezone.now() - datetime.timedelta(days=1),
        dispensed_by="Grand Pharm Yunusobod"
    )
    PrescriptionItem.objects.create(prescription=rx2, name="Azitromitsin 500mg", dosage="Kuniga 1 mahal ovqatdan keyin", count="3 dona", duration="3 kun")
    PrescriptionItem.objects.create(prescription=rx2, name="Ambroksol sirop", dosage="Kuniga 3 mahal 1 osh qoshiq", count="1 flakon", duration="7 kun")

    # 6. Create Appointment Records
    AppointmentRecord.objects.create(
        id="rec-1",
        patient=user_objs['u-patient-1'],
        patient_id_str="u-patient-1",
        doctor=doctor_objs['doc-1'],
        doctor_name="Dr. Nigora Rahimova",
        clinic_name="Yunusobod 7-son Markaziy Poliklinika",
        specialty="Kardiolog",
        diagnosis="I-darajali Gipertoniya kasalligi (Arterial gipertenziya)",
        symptoms="Bosh orqa qismida og'irlik, qon bosimi 145/95 mmHg ga ko'tarilishi",
        doctor_notes="Parhezga rioya qilish: tuz miqdorini kamaytirish, kunlik 8000 qadam yurish. EKG tahlilida sinus ritmi normada.",
        prescription_code="RX-78945",
        lab_results="Umumiy qon tahlili: Gemoglobin 142 g/l, ECHT 8 mm/soat (normada)."
    )

    AppointmentRecord.objects.create(
        id="rec-2",
        patient=user_objs['u-patient-1'],
        patient_id_str="u-patient-1",
        doctor=doctor_objs['doc-5'],
        doctor_name="Klinik Laboratoriya",
        clinic_name="Yunusobod 7-son Markaziy Poliklinika",
        specialty="Laboratoriya",
        diagnosis="Umumiy laboratoriya diagnostikasi",
        symptoms="Profilaktik qon va biokimyo tahlili",
        doctor_notes="Xolesterin: 4.8 mmol/l, Qondagi qand miqdori: 5.1 mmol/l (Hammasi normada)",
        prescription_code=None,
        lab_results="OAK, glyukoza, lipid spektri tahlil qilingan."
    )

    # 7. Create Notifications
    Notification.objects.create(
        id="notif-1",
        user=user_objs['u-patient-1'],
        title="Navbat eslatmasi 🔔",
        message="Dr. Nigora Rahimova (Kardiolog) qabuliga navbatingiz (A-012) yaqinlashmoqda. Sizdan oldin 1 kishi qoldi.",
        channel="push"
    )

    # 8. Platform settings
    PlatformSettings.objects.create(
        id=1,
        support_phone='+998712345678',
        support_email='support@medqueue.uz',
    )

    # 9. Family Hub seed
    FamilyMember.objects.create(
        id='fm-1',
        owner=user_objs['u-patient-1'],
        full_name='Madina Karimova',
        relation='Turmush o\'rtog\'i',
        phone='+998901112233',
        birth_year=1992
    )
    FamilyMember.objects.create(
        id='fm-2',
        owner=user_objs['u-patient-1'],
        full_name='Sardor Karimov',
        relation='Farzand',
        phone='',
        birth_year=2016
    )

    MedCoinLedger.objects.create(
        id='mc-seed-1',
        user=user_objs['u-patient-1'],
        amount=120,
        reason='Boshlang\'ich MedCoins + Health Quiz'
    )

    print("MedQueue Tashkent Database seeded successfully!")

class Command(BaseCommand):
    help = "Seed initial demo data for MedQueue Tashkent"

    def handle(self, *args, **options):
        seed_database()
        self.stdout.write(self.style.SUCCESS("Demo ma'lumotlar muvaffaqiyatli yuklandi!"))
