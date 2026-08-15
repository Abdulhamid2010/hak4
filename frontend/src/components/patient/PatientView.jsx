import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { FamilyHub } from './FamilyHub';
import { HealthQuiz } from './HealthQuiz';
import { LiveTicketCard } from './LiveTicketCard';
import { TriageModal } from './TriageModal';
import {
  Search,
  MapPin,
  Clock,
  Sparkles,
  Building2,
  ChevronRight,
  ShieldCheck,
  Star,
  Users,
  Send,
  Navigation
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundManager } from '../../utils/sound';
import { getUserGeo, haversineKm, walkMinutes, yandexMapsUrl } from '../../utils/geo';

const DISTRICTS = ['Barchasi', 'Yunusobod', 'Olmazor', 'Shayxontohur', 'Chilonzor', 'Mirzo Ulug\'bek'];
const SPECIALTIES = ['Barchasi', 'Kardiolog', 'Terapevt', 'Pediatr', 'Nevropatolog', 'Oftalmolog', 'LOR', 'Laboratoriya & Tahlil'];

export const PatientView = () => {
  const { currentUser } = useAuth();
  const [tickets, setTickets] = useState([]);
  const [clinics, setClinics] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [selectedDistrict, setSelectedDistrict] = useState('Barchasi');
  const [selectedSpecialty, setSelectedSpecialty] = useState('Barchasi');
  const [searchQuery, setSearchQuery] = useState('');
  const [isTriageOpen, setIsTriageOpen] = useState(false);
  const [bookingModalDoc, setBookingModalDoc] = useState(null);
  const [bookingNotes, setBookingNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [familyFor, setFamilyFor] = useState(null);
  const [userGeo, setUserGeo] = useState({ lat: 41.3111, lon: 69.2797 });
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    getUserGeo().then(setUserGeo);
    api.getSettings().then((r) => r.success && setSettings(r.settings)).catch(() => {});
  }, []);

  const fetchPatientData = async () => {
    try {
      if (currentUser?.id) {
        const ticketRes = await api.getPatientTickets(currentUser.id);
        if (ticketRes.success) setTickets(ticketRes.tickets || []);
      }
      const [clinicRes, docRes] = await Promise.all([
        api.getClinics({ district: selectedDistrict, search: searchQuery }),
        api.getDoctors({ specialty: selectedSpecialty })
      ]);
      if (clinicRes.success) setClinics(clinicRes.clinics || []);
      if (docRes.success) setDoctors(docRes.doctors || []);
    } catch (e) {
      console.error('Data fetch error:', e);
    }
  };

  useEffect(() => { fetchPatientData(); }, [currentUser, selectedDistrict, selectedSpecialty, searchQuery]);

  useEffect(() => {
    const handleUpdate = () => fetchPatientData();
    window.addEventListener('medqueue:update', handleUpdate);
    return () => window.removeEventListener('medqueue:update', handleUpdate);
  }, [currentUser]);

  const handleBookTicket = async () => {
    if (!bookingModalDoc) return;
    try {
      setIsSubmitting(true);
      const patientName = familyFor?.full_name || currentUser.full_name;
      const patientPhone = familyFor?.phone || currentUser.phone;
      const res = await api.createTicket({
        patient_id: currentUser.id,
        patient_name: patientName,
        patient_phone: patientPhone,
        doctor_id: bookingModalDoc.id,
        clinic_id: bookingModalDoc.clinic_id,
        notes: bookingNotes + (familyFor ? ` [Family Hub: ${familyFor.relation}]` : '')
      });
      if (res.success) {
        soundManager.playSuccessChime();
        confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
        setBookingModalDoc(null);
        setBookingNotes('');
        fetchPatientData();
      }
    } catch (e) {
      alert('Xatolik: ' + e.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const walkInfo = (clinic) => {
    if (!clinic?.latitude) return null;
    const km = haversineKm(userGeo.lat, userGeo.lon, clinic.latitude, clinic.longitude);
    return { km: km.toFixed(1), min: walkMinutes(km) };
  };

  const activeTickets = tickets.filter(t => ['waiting', 'called', 'in_progress'].includes(t.status));

  return (
    <div className="space-y-8">
      {activeTickets.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            Faol Navbat ({activeTickets.length})
          </h2>
          <div className="space-y-4">
            {activeTickets.map(t => (
              <LiveTicketCard key={t.id} ticket={t} onRefresh={fetchPatientData} />
            ))}
          </div>
        </section>
      )}

      <div className="mq-hero text-white liquid-morph">
        <div className="mq-hero-glow" />
        <div className="max-w-2xl relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/20 text-cyan-200 border border-cyan-400/30 mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            MedQueue Tashkent · AI · Smart Triaj · Maps
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Klinikada kutmasdan — uydan onlayn navbat.
          </h1>
          <p className="text-sm text-sky-100/80 mt-3 leading-relaxed max-w-lg">
            Family Hub, MedCoins, GPS walk-time va real-vaqtda jonli navbat — barchasi bir joyda.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={() => { soundManager.playNeonBlip(); setIsTriageOpen(true); }}
              className="bg-white text-slate-900 font-bold px-5 py-3 rounded-xl text-xs hover:bg-cyan-50 transition-all flex items-center gap-2 shadow-lg cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-teal-600" />
              AI Triaj · 3D Anatomy
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <FamilyHub onSelectMember={setFamilyFor} />
        <HealthQuiz />
      </div>

      {familyFor && (
        <div className="text-xs bg-teal-50 border border-teal-200 text-teal-800 rounded-xl px-4 py-2">
          Navbat <strong>{familyFor.full_name}</strong> ({familyFor.relation}) nomiga olinadi
        </div>
      )}

      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Shifokorlar va Tahlillar</h2>
            <p className="text-xs text-slate-500">Walk-time · Yandex Maps</p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Qidiruv..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {DISTRICTS.map((d) => (
            <button key={d} onClick={() => setSelectedDistrict(d)} className={`filter-pill ${selectedDistrict === d ? 'active' : ''}`}>{d}</button>
          ))}
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {SPECIALTIES.map((s) => (
            <button key={s} onClick={() => setSelectedSpecialty(s)} className={`filter-pill ${selectedSpecialty === s ? 'active' : ''}`}>{s}</button>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {doctors.map((doc) => {
          const clinic = clinics.find(c => c.id === doc.clinic_id);
          const isLab = doc.service_type === 'lab';
          const walk = walkInfo(clinic);
          return (
            <div key={doc.id} className="med-card p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-base ${isLab ? 'bg-teal-100' : 'bg-sky-100'}`}>
                      {isLab ? '🧪' : '👨‍⚕️'}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{doc.full_name}</h3>
                      <span className="text-xs font-semibold text-sky-700">{doc.specialty}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    {doc.rating}
                  </div>
                </div>
                <div className="mt-4 space-y-1.5 text-xs text-slate-500">
                  <div className="flex items-center gap-1.5"><Building2 className="w-3.5 h-3.5" /><span className="truncate">{clinic?.name}</span></div>
                  <div className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /><span>{clinic?.district} · {doc.room_number}</span></div>
                  {walk && (
                    <div className="flex items-center justify-between pt-1">
                      <span className="flex items-center gap-1 text-teal-700 font-semibold">
                        <Navigation className="w-3.5 h-3.5" /> ~{walk.min} daq ({walk.km} km)
                      </span>
                      {clinic && (
                        <a href={yandexMapsUrl(clinic.latitude, clinic.longitude, clinic.name)} target="_blank" rel="noreferrer" className="text-[10px] text-sky-600 underline">Yandex</a>
                      )}
                    </div>
                  )}
                </div>
                <div className="mt-4 p-3 bg-slate-50 rounded-xl border border-slate-200 flex justify-between text-xs">
                  <span className="flex items-center gap-1"><Users className="w-4 h-4 text-sky-600" /> {doc.waiting_count || 0}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> ~{doc.est_wait_minutes || 5} daq</span>
                </div>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100">
                <button onClick={() => setBookingModalDoc(doc)} className="w-full btn-primary text-xs py-2.5">
                  Navbat olish <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </section>

      <TriageModal isOpen={isTriageOpen} onClose={() => setIsTriageOpen(false)} onSelectSpecialty={setSelectedSpecialty} />

      {bookingModalDoc && (
        <div className="modal-backdrop">
          <div className="modal-content p-6">
            <div className="flex justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-base font-bold">Navbatni tasdiqlash</h3>
                <p className="text-xs opacity-70">Bemor: {familyFor?.full_name || currentUser?.full_name}</p>
              </div>
              <button onClick={() => setBookingModalDoc(null)}>✕</button>
            </div>
            <div className="mt-4 space-y-3 text-xs text-slate-800">
              <div className="p-4 bg-sky-50 rounded-xl space-y-1">
                <div className="flex justify-between"><span>Shifokor</span><strong>{bookingModalDoc.full_name}</strong></div>
                <div className="flex justify-between"><span>Xona</span><strong>{bookingModalDoc.room_number}</strong></div>
              </div>
              <textarea rows={2} value={bookingNotes} onChange={(e) => setBookingNotes(e.target.value)} placeholder="Izoh..." className="w-full border rounded-xl p-2.5" />
            </div>
            <div className="mt-5 flex justify-end gap-3">
              <button onClick={() => setBookingModalDoc(null)} className="btn-secondary text-xs">Bekor</button>
              <button disabled={isSubmitting} onClick={handleBookTicket} className="btn-primary text-xs">{isSubmitting ? '...' : 'Tasdiqlash'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
