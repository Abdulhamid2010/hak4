# MedQueue Tashkent — Texnik Topshiriq (v2)

## 1. Muammo va maqsad

Toshkent shahridagi davlat va xususiy klinikalarda bemorlar jismonan navbat kutishga majbur. Yechim: bemor onlayn navbat oladi, navbat yaqinlashganda xabar oladi, ko'rik va tahlil tarixini raqamli ko'radi.

**MVP doirasi (hackathon uchun):** faqat quyidagilar. Boshqa hech narsa qo'shilmaydi.
1. Onlayn navbat olish (shifokor qabuli / lab tahlili)
2. Jonli navbat holati (necha kishi qoldi, taxminiy vaqt)
3. Xabarnoma (navbat yaqinlashganda — push/Telegram)
4. Ko'rik va tahlil natijalari tarixi
5. Rolga qarab boshqaruv paneli (shifokor, admin, dorixona)

## 2. Arxitektura (soddalashtirilgan)

```
+-------------------------------------------------------+
|   Django REST Framework Backend                       |
|   PostgreSQL | JWT Auth | Django Channels (WebSocket)  |
+-------------------------------------------------------+
        ^                    ^                    ^
        | REST/WS            | REST/WS            | Webhook
   +----+-----+        +-----+------+        +-----+------+
   | Web SPA  |        | Admin/     |        | Telegram   |
   | (React + |        | Doctor     |        | Bot        |
   | Tailwind)|        | Panel      |        | (aiogram)  |
   +----------+        +------------+        +------------+
```

- **Backend**: Django REST Framework, PostgreSQL, JWT (SimpleJWT), Django Channels — faqat navbat holatini real-vaqtda yangilash uchun (WebSocket), 3D/animatsiya uchun emas.
- **Frontend**: React yoki Vue + TailwindCSS. Animatsiya faqat funksional: progress-bar, raqam o'zgarishi, toast xabarnoma. 3D/WebGL yo'q.
- **Telegram bot**: aiogram 3, faqat xabarnoma va tezkor navbat olish uchun.

**Nima olib tashlandi va nega:**
| Eski TZ elementi | Nega olib tashlandi |
|---|---|
| Three.js cyber-grid, cursor gravity, particle sphere | Funksiyaga aloqasi yo'q, faqat resurs sarflaydi |
| 3D anatomiya hologramma (AI Triaj) | Oddiy simptom-select bilan almashtirildi |
| Audio-reactive voice sphere | "Yozmoqda..." oddiy indikator bilan almashtirildi |
| Digital Signage TV, Family Hub, Health-Quiz | MVP doirasidan tashqari, alohida loyihalar |
| Predictive Analytics xaritasi | Ma'lumot yetarli emas, keyingi bosqich uchun |

## 3. Rollar va real funksiyalar

| Rol | Platforma | Funksiyalar (faqat ishlaydiganlar) |
|---|---|---|
| **PATIENT** (Bemor) | Web SPA + Telegram bot | Klinika/shifokor tanlash, navbat olish, jonli navbat holati, tarix ko'rish, bekor qilish |
| **DOCTOR** (Shifokor) | Web panel | Navbatdagi bemorlar ro'yxati, "Keyingisini chaqirish", ko'rik yozuvi kiritish, retsept yozish |
| **CLINIC_ADMIN** (Klinika admini) | Web panel | Kunlik statistika, offline bemorga qo'lda token berish, shifokorlar jadvalini boshqarish |
| **PHARMACIST** (Dorixona) | Web panel | Retsept kodini kiritish/tekshirish, retseptni yopish |
| **SUPER_ADMIN** | Web panel | Barcha klinikalar bo'yicha umumiy statistika (jadval va sonlar, xarita emas) |

## 4. Django ilovalari (apps) tuzilishi

```
medqueue/
├── users/          # JWT auth, rollar, profil
├── clinics/         # Klinika, bo'lim, shifokor jadvali
├── queue/            # Navbat logikasi (asosiy modul)
├── appointments/    # Qabul/tahlil yozuvlari, tarix
├── prescriptions/   # Retseptlar (dorixona uchun)
├── notifications/   # Push + Telegram xabarnoma
├── telegram_bot/    # aiogram integratsiyasi
└── analytics/        # Admin statistikasi
```

## 5. Asosiy modellar (qisqacha)

- `User(role, phone, full_name)`
- `Clinic(name, address, working_hours)`
- `Doctor(user, clinic, specialty, schedule)`
- `QueueTicket(patient, doctor, number, status[waiting/called/in_progress/done/cancelled], created_at, called_at)`
- `AppointmentRecord(patient, doctor, diagnosis, created_at)`
- `Prescription(patient, doctor, code, items, status[open/closed])`
- `Notification(user, message, sent_at, channel[push/telegram])`

## 6. Asosiy API endpointlar

```
POST   /api/auth/login/                  JWT olish
POST   /api/auth/register/

GET    /api/clinics/                     Klinikalar ro'yxati
GET    /api/clinics/{id}/doctors/        Shifokorlar

POST   /api/queue/tickets/                Navbat olish
GET    /api/queue/tickets/{id}/          Navbat holati (poll/WS)
POST   /api/queue/tickets/{id}/cancel/
POST   /api/queue/tickets/{id}/call/       [DOCTOR] keyingisini chaqirish
POST   /api/queue/tickets/{id}/complete/   [DOCTOR] yakunlash

GET    /api/appointments/history/         Bemor tarixi
POST   /api/prescriptions/{code}/verify/  [PHARMACIST]
POST   /api/prescriptions/{code}/close/   [PHARMACIST]

GET    /api/analytics/summary/            [ADMIN/SUPER_ADMIN]

WS     /ws/queue/{clinic_id}/             Jonli navbat yangilanishi
```

## 7. Dizayn yo'nalishi (UI/UX)

Yevropa uslubi = toza, funksional, minimal. Qat'iy qoidalar:
- Rangda 1 ta asosiy aksent + neytral fon, ortiqcha gradient/effekt yo'q
- Har bir tugma real amalga bog'langan (holat o'zgaradi, ma'lumot yangilanadi)
- Animatsiya faqat holat o'zgarishini ko'rsatish uchun (raqam yangilanishi, progress)
- Hech qanday 3D/parallax/particle effekt yo'q

## 8. Ishga tushirish (Docker + Procfile)

Backend va frontend **bir-biriga xalaqit bermasdan**, alohida konteynerlarda, lekin bitta buyruq bilan birga ishga tushadi.

**Tuzilma:**
```
medqueue/
├── backend/
│   ├── Dockerfile
│   ├── Procfile
│   └── ... (Django loyihasi)
├── frontend/
│   ├── Dockerfile
│   └── ... (React/Vite loyihasi)
├── docker-compose.yml
└── .env.example
```

**Portlar taqsimoti (to'qnashuv bo'lmasligi uchun):**
| Xizmat | Port | Vazifasi |
|---|---|---|
| backend (Daphne/ASGI) | 8000 | REST API + WebSocket |
| frontend (Vite dev) | 5173 | SPA (bemor/klinika interfeysi) |
| postgres | 5432 | Baza |
| redis | 6379 | Channels layer + Celery broker |
| nginx (prod, ixtiyoriy) | 80 | Ikkalasini bitta domenga yig'ish |

**Procfile ichidagi jarayonlar** (`backend/Procfile`) — bittasi to'xtasa boshqasiga ta'sir qilmaydi:
- `web` — Daphne ASGI server (REST + WebSocket)
- `worker` — Celery (xabarnomalarni fon rejimida yuborish uchun)
- `bot` — Telegram bot (aiogram, alohida process)

**Ishga tushirish:**
```bash
docker compose up --build
```
Bu bitta buyruq bilan: PostgreSQL, Redis, Django backend (barcha Procfile jarayonlari bilan) va React frontend parallel ko'tariladi. Har biri o'z konteynerida, o'z portida — bir-biriga xalaqit bermaydi.

