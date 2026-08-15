# MedQueue Tashkent (v2) — Raqamli Tibbiy Navbat & E-Retsept Tizimi

> **Toshkent shahridagi davlat va xususiy poliklinikalar uchun real-vaqtda ishlovchi yagona tibbiy navbat, elektron retsept (e-prescription) va raqamli tibbiy pasport platformasi.**

---

## 🚀 Muammo va Yechim

* **Muammo:** Toshkent poliklinikalarida bemorlar shifokor xonasi oldida soatlab jismoniy navbatda kutishadi, tahlil natijalari va retseptlar qog'ozda yo'qolib ketadi.
* **Yechim:** MedQueue orqali bemor uydan turib onlayn navbat oladi, jonli navbat holatini (necha kishi qoldi, taxminiy qabul vaqti) kuzatadi, shifokor qabulga chaqirganda ovozli va push xabarnoma oladi, elektron retsepti (RX-kod) bilan to'g'ridan-to'g'ri dorixonadan dori oladi.

---

## 💎 Asosiy Funksiyalar va UI/UX Imkoniyatlari

### 1. 👤 Bemor Portali (Patient SPA)
* **Jonli Raqamli Chipta (Medical Boarding Pass):** Unikal chipta raqami (`A-012`), xona raqami, "Sizdan oldin 1 kishi bor", jonli taxminiy vaqt taymeri.
* **Smart Simptom Triaji (AI Triage Yordamchisi):** Bemor o'z shikoyatini tanlasa, tizim avtomatik tegishli mutaxassisga yo'naltiradi.
* **Toshkent Tumanlari Filtri:** Yunusobod, Olmazor, Shayxontohur, Chilonzor, Mirzo Ulug'bek klinikalari va shifokorlari.
* **Elektron Retseptlar (E-Prescription):** Unikal `RX-78945` kodi, buyurilgan dorilar dozasi va muddati, dorixonada berilganlik holati.
* **Raqamli Tibbiy Pasport:** Barcha oldingi ko'riklar, tashxislar va laboratoriya tahlil xulosalari tarixi.

### 2. 👨‍⚕️ Shifokor Ish Stoli (Doctor Workspace)
* **Real-vaqtda Bemor Chaqirish ("Next Call"):** Bitta tugma orqali navbatdagi bemorga ovozli signal (audio chime & speech synthesis) va jonli bildirishnoma boradi.
* **Qabulni Boshlash va Yakunlash:** Tashxis (Diagnosis), shifokor tavsiyalari va elektron retsept generatsiyasi.

### 3. 🏥 Klinika Admini (Clinic Admin)
* **Jonli Xonalar Monitoringi:** Har bir shifokor xonasidagi joriy bemor va kutayotganlar soni.
* **Offline Bemorga Token Berish:** Klinikaga kelgan keksa yoshdagilar yoki smartfonsiz bemorlarga qo'lda tezkor chipta chiqarish.

### 4. 💊 Dorixona Portali (Pharmacist Terminal)
* **RX Kod Bo'yicha Qidirish & Tekshirish:** `RX-78945` kodi orqali shifokor, klinika va buyurilgan dorilar tarkibini tekshirish.
* **Dorilarni Berish va Retseptni Yopish:** Bemorga dorilar berilgach, retsept holati bir zumda yangilanadi.

### 5. 👑 Toshkent Sog'liqni Saqlash Boshqarmasi (Super Admin)
* Toshkent bo'yicha 5+ klinikalar samaradorligi, kunlik qabullar soni, o'rtacha kutish vaqti va soatlar bo'yicha yuklama grafigi.

### 6. 📺 Kutish Zali TV Monitori (Digital Signage / Kiosk)
* Poliklinika kutish zali TV ekranlari uchun maxsus yuqori kontrastli jonli tablo: **CHIPTA RAQAMI ➔ XONA ➔ SHIFOKOR**.

### 7. ⚡ Demo Rol Tanlovchi (Demo Switcher)
* Ekran yuqorisidagi panel orqali 1 click bilan rollar o'rtasida o'tish imkoniyati (Bemor ↔ Shifokor ↔ Admin ↔ Dorixona ↔ Super Admin ↔ TV Tablo).

---

## 🛠 Texnologik Stack

* **Backend:** Python 3.13, Django 5.x, Django REST Framework, SQLite / PostgreSQL.
* **Frontend:** React 18, Vite (SPA), Web Audio API (hospital chimes & voice prompts), Tailwind/Modern Cyber Design System.
* **Server & Deploy:** Gunicorn, Render (`render.yaml`), Procfile.

---

## ⚙️ Lokal Ishga Tushirish (Quick Start)

```bash
# 1. Bog'liqliklarni o'rnatish
pip install -r requirements.txt

# 2. Migratsiyalarni amalga oshirish
python manage.py migrate

# 3. Serverni ishga tushirish
python manage.py runserver 0.0.0.0:8000
```

* **Frontend SPA & API:** http://localhost:8000
* **Django Admin Paneli:** http://localhost:8000/django-admin/
  * **Login:** `admin`
  * **Parol:** `admin123`

---

## ☁️ Render Deploy

Render platformasida 1-click deploy uchun loyihada `render.yaml` va `build.sh` sozlangan.
* **Build Command:** `./build.sh`
* **Start Command:** `gunicorn medqueue.wsgi:application --bind 0.0.0.0:$PORT`

---

## 📋 Asosiy API Endpointlar

| Metod | Endpoint | Tavsif |
|---|---|---|
| `POST` | `/api/auth/login` | Tizimga kirish / JWT |
| `GET` | `/api/clinics/` | Toshkent klinikalar ro'yxati va filtri |
| `GET` | `/api/doctors/` | Shifokorlar va navbat yuklamasi |
| `POST` | `/api/queue/tickets` | Onlayn navbat olish |
| `GET` | `/api/queue/tickets/:id` | Chiptaning jonli holati |
| `POST` | `/api/queue/tickets/:id/call` | [Shifokor] Keyingisini chaqirish |
| `POST` | `/api/queue/tickets/:id/complete`| [Shifokor] Qabulni yakunlash |
| `GET` | `/api/prescriptions/:code/verify`| [Dorixona] Retseptni tekshirish |
| `POST` | `/api/prescriptions/:code/close` | [Dorixona] Retseptni yopish |
| `GET` | `/api/analytics/summary` | [Super Admin] Shahar statistikasi |
| `GET/PUT`| `/api/settings` | Platforma umumiy sozlamalari |
