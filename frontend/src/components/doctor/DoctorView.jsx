import React, { useState, useEffect, useRef } from 'react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { soundManager } from '../../utils/sound';
import { fireShockwave } from '../effects/Shockwave';
import { AudioReactiveSphere } from '../effects/AudioReactiveSphere';
import {
  UserCheck,
  PhoneCall,
  CheckCircle2,
  Plus,
  Trash2,
  Pill,
  Volume2,
  Mic,
  MicOff,
  Users,
  Zap
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const DoctorView = () => {
  const { currentUser, activeDoctorId } = useAuth();
  const [queueData, setQueueData] = useState({
    current_patient: null,
    waiting_patients: [],
    completed_patients: [],
    stats: { waiting_count: 0, served_today: 0, avg_consult_minutes: 12 }
  });
  const [loading, setLoading] = useState(true);
  const [isCalling, setIsCalling] = useState(false);
  const [dissolving, setDissolving] = useState(false);

  const [isCompleteModalOpen, setIsCompleteModalOpen] = useState(false);
  const [diagnosis, setDiagnosis] = useState('');
  const [notes, setNotes] = useState('');
  const [labResults, setLabResults] = useState('');
  const [prescriptionItems, setPrescriptionItems] = useState([
    { name: 'Kardiomagnil 75mg', dosage: 'Kuniga 1 mahal kechqurun', count: '30 dona', duration: '1 oy' }
  ]);

  // Voice-to-text
  const [listening, setListening] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  const recognitionRef = useRef(null);
  const audioIntervalRef = useRef(null);

  const fetchDoctorQueue = async () => {
    try {
      setLoading(true);
      const res = await api.getDoctorQueue(activeDoctorId || 'doc-1');
      if (res.success) {
        setQueueData(res);
      }
    } catch (e) {
      console.error("Doctor queue fetch error:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctorQueue();
  }, [activeDoctorId]);

  // Global socket listener
  useEffect(() => {
    const handleUpdate = () => {
      fetchDoctorQueue();
    };
    window.addEventListener('medqueue:update', handleUpdate);
    return () => window.removeEventListener('medqueue:update', handleUpdate);
  }, [activeDoctorId]);

  const handleCallNext = async (ticketId, evt) => {
    try {
      setIsCalling(true);
      setDissolving(true);
      soundManager.playCallChime();
      soundManager.playWhoosh();
      if (evt) fireShockwave(evt, '#34d399');
      else fireShockwave(null, '#34d399');

      const targetId = ticketId || activeDoctorId;
      const res = await api.callPatient(targetId);
      if (res.success) {
        soundManager.speak(`${res.ticket.ticket_number} raqamli bemor ${res.ticket.patient_name}, ${res.ticket.room_number}-xonaga marhamat`);
        setTimeout(() => {
          setDissolving(false);
          fetchDoctorQueue();
        }, 400);
      }
    } catch (e) {
      setDissolving(false);
      alert("Xatolik: " + e.message);
    } finally {
      setIsCalling(false);
    }
  };

  const stopVoice = () => {
    recognitionRef.current?.stop?.();
    setListening(false);
    if (audioIntervalRef.current) {
      clearInterval(audioIntervalRef.current);
      audioIntervalRef.current = null;
    }
    setAudioLevel(0);
  };

  const startVoice = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      alert("Brauzeringiz Voice-to-Text ni qo'llab-quvvatlamaydi (Chrome tavsiya etiladi).");
      return;
    }
    soundManager.playNeonBlip();
    const rec = new SR();
    rec.lang = 'uz-UZ';
    rec.continuous = true;
    rec.interimResults = true;
    rec.onresult = (event) => {
      let transcript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      if (transcript.trim()) {
        setDiagnosis((d) => (d ? `${d} ${transcript}` : transcript));
        // Simple medicine parse heuristic
        if (/mg|tablet|kapsula|dori/i.test(transcript)) {
          setPrescriptionItems((items) => [
            ...items,
            { name: transcript.trim().slice(0, 80), dosage: 'Kuniga 1 mahal', count: '1 quti', duration: '7 kun' }
          ]);
        }
      }
    };
    rec.onerror = () => stopVoice();
    rec.onend = () => stopVoice();
    recognitionRef.current = rec;
    rec.start();
    setListening(true);
    // Fake reactive audio level when mic is on (visual WOW without mic permission stream)
    audioIntervalRef.current = setInterval(() => {
      setAudioLevel(0.25 + Math.random() * 0.75);
    }, 80);
  };

  const toggleVoice = () => {
    if (listening) stopVoice();
    else startVoice();
  };

  useEffect(() => () => stopVoice(), []);

  const handleStartConsultation = async (ticketId) => {
    try {
      await api.startConsultation(ticketId);
      fetchDoctorQueue();
    } catch (e) {
      alert("Xatolik: " + e.message);
    }
  };

  const handleAddMedicine = () => {
    setPrescriptionItems([
      ...prescriptionItems,
      { name: '', dosage: 'Kuniga 1 mahal', count: '1 quti', duration: '7 kun' }
    ]);
  };

  const handleRemoveMedicine = (idx) => {
    setPrescriptionItems(prescriptionItems.filter((_, i) => i !== idx));
  };

  const handleMedicineChange = (idx, field, value) => {
    const updated = [...prescriptionItems];
    updated[idx][field] = value;
    setPrescriptionItems(updated);
  };

  const handleSubmitComplete = async () => {
    if (!queueData.current_patient) return;
    try {
      const validItems = prescriptionItems.filter(p => p.name.trim() !== '');
      const res = await api.completeConsultation(queueData.current_patient.id, {
        diagnosis: diagnosis || "Rejali tibbiy ko'rik",
        notes: notes || "Tavsiyalar berildi",
        prescription_items: validItems,
        lab_results: labResults
      });

      if (res.success) {
        soundManager.playSuccessChime();
        confetti({
          particleCount: 70,
          spread: 50,
          origin: { y: 0.5 }
        });
        setIsCompleteModalOpen(false);
        setDiagnosis('');
        setNotes('');
        setLabResults('');
        fetchDoctorQueue();
      }
    } catch (e) {
      alert("Xatolik: " + e.message);
    }
  };

  const currentPatient = queueData.current_patient;

  return (
    <div className="space-y-6">
      {/* Top Doctor Profile & Stats Header */}
      <div className="med-card p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-600 to-teal-500 text-white flex items-center justify-center text-2xl shadow-md shadow-cyan-500/30">
            👨‍⚕️
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-slate-900 brand-display">{currentUser?.full_name || 'Dr. Nigora Rahimova'}</h1>
              <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
                Qabulda
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {currentUser?.specialty || 'Kardiologiya'} • Xona: <strong className="text-slate-800">{currentUser?.room_number || '204'}</strong>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-slate-50 border border-slate-200 px-4 py-2 rounded-xl text-center">
            <span className="text-[11px] text-slate-500 font-medium block">Kutayotganlar</span>
            <span className="text-lg font-extrabold text-sky-600">{queueData.waiting_patients?.length || 0}</span>
          </div>
          <div className="bg-slate-50 border border-slate-200 px-4 py-2 rounded-xl text-center">
            <span className="text-[11px] text-slate-500 font-medium block">Bugun qabul</span>
            <span className="text-lg font-extrabold text-emerald-600">{queueData.completed_patients?.length || 0}</span>
          </div>
        </div>
      </div>

      {/* Voice Clinical Assistant + Emergency */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 med-card p-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <Mic className="w-3.5 h-3.5 text-teal-600" />
                Voice-to-Text Clinical Assistant
              </h2>
              <p className="text-[11px] text-slate-400 mt-0.5">Ovozli tashxis / dori → matn + RX</p>
            </div>
            <button
              onClick={toggleVoice}
              className={`btn-primary text-xs py-2 ${listening ? 'bg-rose-600' : ''}`}
            >
              {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              <span>{listening ? 'To\'xtatish' : 'Mikrofon'}</span>
            </button>
          </div>
          <AudioReactiveSphere active={listening} level={audioLevel} />
        </div>
        <div className="med-card p-4 flex flex-col justify-between">
          <div>
            <h2 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              Smart Emergency Bypass
            </h2>
            <p className="text-[11px] text-slate-400 mt-1">Shoshilinch bemorni navbatdan ustuvor chaqirish</p>
          </div>
          <button
            disabled={!queueData.waiting_patients?.length || isCalling}
            onClick={(e) => {
              const first = queueData.waiting_patients[0];
              if (first) handleCallNext(first.id, e);
            }}
            className="mt-4 w-full btn-success text-xs py-3"
          >
            <Zap className="w-4 h-4" />
            Priority Call (Emergency)
          </button>
        </div>
      </div>

      {/* Main Grid: Active Patient on Left, Queue on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Joriy Chaqirilgan Bemor
          </h2>

          {currentPatient ? (
            <div className={`med-card p-6 border-2 border-emerald-500 bg-gradient-to-br from-emerald-50/40 via-white to-sky-50/40 shadow-lg shadow-emerald-500/5 flip-in ${dissolving ? 'particle-dissolve' : ''}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div className="flex items-start gap-4">
                  <div className="bg-emerald-600 text-white px-4 py-3 rounded-2xl text-center font-mono font-black text-2xl shadow-md">
                    {currentPatient.ticket_number}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      {currentPatient.status === 'called' ? 'Xonaga chaqirildi' : 'Qabul qilinmoqda'}
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-900 mt-1">{currentPatient.patient_name}</h3>
                    <p className="text-xs text-slate-500 font-mono">{currentPatient.patient_phone}</p>
                  </div>
                </div>
                <button
                  onClick={(e) => handleCallNext(currentPatient.id, e)}
                  className="p-2 bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <Volume2 className="w-4 h-4 text-emerald-600" />
                  <span>Qayta chaqirish</span>
                </button>
              </div>

              <div className="mt-4 bg-white p-4 rounded-xl border border-slate-200/80 text-xs">
                <span className="font-bold text-slate-700 block mb-1">Bemorning shikoyatlari / Izoh:</span>
                <p className="text-slate-600 leading-relaxed">
                  {currentPatient.notes || "Shikoyatlar ko'rsatilmagan (Birlamchi ko'rik)"}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                {currentPatient.status === 'called' ? (
                  <button
                    onClick={() => handleStartConsultation(currentPatient.id)}
                    className="btn-primary text-xs"
                  >
                    <UserCheck className="w-4 h-4" />
                    <span>Qabulni boshlash</span>
                  </button>
                ) : (
                  <span className="text-xs font-bold text-sky-700 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-sky-500 animate-ping"></span>
                    Ko'rik davom etmoqda...
                  </span>
                )}
                <button
                  onClick={() => {
                    soundManager.playClick();
                    setIsCompleteModalOpen(true);
                  }}
                  className="btn-success text-xs shadow-md shadow-emerald-600/20"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Yakunlash & Retsept</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="med-card p-12 text-center border-dashed border-2 border-slate-200">
              <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-sm font-bold text-slate-700">Hozirda chaqirilgan bemor yo'q</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                Next bosilganda shockwave + particle dissolve
              </p>
              <button
                disabled={queueData.waiting_patients?.length === 0 || isCalling}
                onClick={(e) => handleCallNext(undefined, e)}
                className={`mt-5 btn-primary text-xs px-6 py-3 shadow-lg shadow-sky-600/20 ${
                  queueData.waiting_patients?.length === 0 ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                <PhoneCall className="w-4 h-4" />
                <span>Keyingi bemorni chaqirish (Next)</span>
              </button>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Navbatdagi Bemorlar ({queueData.waiting_patients?.length || 0})
          </h2>

          {queueData.waiting_patients?.length === 0 ? (
            <div className="med-card p-8 text-center text-xs text-slate-400">
              Kutish zalida bemorlar yo'q
            </div>
          ) : (
            <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
              {queueData.waiting_patients.map((p) => (
                <div
                  key={p.id}
                  className="med-card p-3.5 flex items-center justify-between flip-in"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-xs bg-slate-100 text-slate-800 px-2.5 py-1 rounded-lg">
                      {p.ticket_number}
                    </span>
                    <div>
                      <p className="text-xs font-bold text-slate-900 leading-tight">{p.patient_name}</p>
                      <span className="text-[11px] text-slate-400 font-mono">{p.patient_phone}</span>
                    </div>
                  </div>
                  <button
                    disabled={isCalling}
                    onClick={(e) => handleCallNext(p.id, e)}
                    className="p-1.5 bg-sky-50 text-sky-700 hover:bg-sky-100 rounded-lg text-xs font-bold transition-colors cursor-pointer"
                  >
                    Chaqirish
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Complete Consultation Modal with e-Prescription & Diagnosis */}
      {isCompleteModalOpen && currentPatient && (
        <div className="modal-backdrop">
          <div className="modal-content p-6 max-w-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">Ko'rikni Yakunlash & Tibbiy Xulosa</h3>
                <p className="text-xs text-slate-500">Bemor: {currentPatient.patient_name} ({currentPatient.ticket_number})</p>
              </div>
              <button
                onClick={() => setIsCompleteModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs">
              {/* Diagnosis input */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Klinik Tashxis (Diagnosis): *
                </label>
                <input
                  type="text"
                  placeholder="Masalan: I-darajali Gipertoniya kasalligi, O'tkir rinit..."
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-sky-500 focus:outline-none font-medium"
                />
              </div>

              {/* Doctor notes */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Shifokor ko'rsatmalari va tavsiyalari:
                </label>
                <textarea
                  rows={2}
                  placeholder="Parhez, jismoniy faollik, takroriy ko'rik muddati..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>

              {/* Lab results note */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Tahlil xulosasi (ixtiyoriy):
                </label>
                <input
                  type="text"
                  placeholder="EKG normada, Gemoglobin 140 g/l..."
                  value={labResults}
                  onChange={(e) => setLabResults(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>

              {/* Prescription Items Builder */}
              <div className="pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5">
                    <Pill className="w-4 h-4 text-sky-600" />
                    <span className="font-bold text-slate-800">Elektron Retsept (RX) biriktirish:</span>
                  </div>

                  <button
                    onClick={handleAddMedicine}
                    className="text-[11px] font-bold text-sky-600 hover:text-sky-800 flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Dori qo'shish</span>
                  </button>
                </div>

                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {prescriptionItems.map((item, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-2">
                      <div className="flex-1 space-y-1.5">
                        <input
                          type="text"
                          placeholder="Dori nomi va dozasi (masalan: Amlodipin 5mg)"
                          value={item.name}
                          onChange={(e) => handleMedicineChange(idx, 'name', e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-xs focus:outline-none"
                        />
                        <div className="grid grid-cols-3 gap-1.5 text-[11px]">
                          <input
                            type="text"
                            placeholder="Qabul qilish"
                            value={item.dosage}
                            onChange={(e) => handleMedicineChange(idx, 'dosage', e.target.value)}
                            className="bg-white border border-slate-200 rounded px-2 py-0.5"
                          />
                          <input
                            type="text"
                            placeholder="Miqdori (30 dona)"
                            value={item.count}
                            onChange={(e) => handleMedicineChange(idx, 'count', e.target.value)}
                            className="bg-white border border-slate-200 rounded px-2 py-0.5"
                          />
                          <input
                            type="text"
                            placeholder="Muddati (1 oy)"
                            value={item.duration}
                            onChange={(e) => handleMedicineChange(idx, 'duration', e.target.value)}
                            className="bg-white border border-slate-200 rounded px-2 py-0.5"
                          />
                        </div>
                      </div>

                      <button
                        onClick={() => handleRemoveMedicine(idx)}
                        className="text-slate-400 hover:text-rose-600 p-1.5"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
              <button
                onClick={() => setIsCompleteModalOpen(false)}
                className="btn-secondary text-xs"
              >
                Bekor qilish
              </button>
              <button
                onClick={handleSubmitComplete}
                className="btn-success text-xs"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Yakunlash va Retseptni berish</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
