import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import {
  Building2,
  Users,
  Clock,
  UserPlus,
  Send,
  Save,
  ExternalLink,
  MessageCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundManager } from '../../utils/sound';

export const AdminView = () => {
  const { activeClinicId } = useAuth();
  const [clinicData, setClinicData] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [isOfflineModalOpen, setIsOfflineModalOpen] = useState(false);
  const [offlineName, setOfflineName] = useState('');
  const [offlinePhone, setOfflinePhone] = useState('');
  const [selectedDocId, setSelectedDocId] = useState('');
  const [offlineNotes, setOfflineNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [supportPhone, setSupportPhone] = useState('');
  const [supportEmail, setSupportEmail] = useState('');
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsMsg, setSettingsMsg] = useState('');

  const fetchAdminData = async () => {
    try {
      const [cRes, dRes] = await Promise.all([
        api.getClinicById(activeClinicId || 'c-1'),
        api.getDoctors({ clinic_id: activeClinicId || 'c-1' })
      ]);
      if (cRes.success) setClinicData(cRes.clinic);
      if (dRes.success) {
        setDoctors(dRes.doctors || []);
        if (dRes.doctors?.length && !selectedDocId) setSelectedDocId(dRes.doctors[0].id);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const loadSettings = async () => {
    try {
      const res = await api.getSettings(true);
      if (res.success && res.settings) {
        const s = res.settings;
        setSupportPhone(s.support_phone || '');
        setSupportEmail(s.support_email || 'support@medqueue.uz');
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchAdminData();
    loadSettings();
  }, [activeClinicId]);

  useEffect(() => {
    const handleUpdate = () => fetchAdminData();
    window.addEventListener('medqueue:update', handleUpdate);
    return () => window.removeEventListener('medqueue:update', handleUpdate);
  }, [activeClinicId]);

  const savePlatformSettings = async () => {
    try {
      setSavingSettings(true);
      setSettingsMsg('');
      const res = await api.updateSettings({
        support_phone: supportPhone.trim(),
        support_email: supportEmail.trim(),
      });
      if (res.success) {
        soundManager.playSuccessChime();
        setSettingsMsg('Saqlandi!');
      }
    } catch (e) {
      setSettingsMsg('Xatolik: ' + e.message);
    } finally {
      setSavingSettings(false);
    }
  };

  const handleIssueOfflineTicket = async () => {
    if (!offlineName || !selectedDocId) {
      alert("Bemor ismi va shifokorni tanlang");
      return;
    }
    try {
      setIsSubmitting(true);
      const res = await api.createTicket({
        patient_name: offlineName,
        patient_phone: offlinePhone || '+998900000000',
        doctor_id: selectedDocId,
        clinic_id: activeClinicId || 'c-1',
        notes: offlineNotes || 'Offline kelgan bemor (Reception token)',
        is_offline: true
      });
      if (res.success) {
        soundManager.playSuccessChime();
        confetti({ particleCount: 60, spread: 50, origin: { y: 0.6 } });
        alert(`Offline chipta: ${res.ticket.ticket_number}`);
        setIsOfflineModalOpen(false);
        setOfflineName('');
        setOfflinePhone('');
        setOfflineNotes('');
        fetchAdminData();
      }
    } catch (e) {
      alert('Xatolik: ' + e.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const totalWaiting = doctors.reduce((acc, d) => acc + (d.waiting_count || 0), 0);

  return (
    <div className="space-y-6">
      <div className="med-card p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-600 to-teal-500 text-white flex items-center justify-center text-2xl">🏥</div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 brand-display">{clinicData?.name || 'Klinika'}</h1>
            <p className="text-xs text-slate-500 mt-0.5">{clinicData?.address} · {clinicData?.working_hours}</p>
          </div>
        </div>
        <button onClick={() => setIsOfflineModalOpen(true)} className="btn-primary text-xs py-2.5 px-4">
          <UserPlus className="w-4 h-4" /> Offline Token (Kiosk)
        </button>
      </div>

      <div className="med-card p-6 space-y-4">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div>
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Phone className="w-4 h-4 text-sky-600" />
              Platforma aloqa va sozlamalari
            </h2>
            <p className="text-[11px] text-slate-500">
              Bemorlar uchun yordam telefoni va elektron pochta manzili
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div>
            <label className="font-bold text-slate-700 block mb-1">Support telefon raqami</label>
            <input
              value={supportPhone}
              onChange={(e) => setSupportPhone(e.target.value)}
              placeholder="+998 71 234-56-78"
              className="w-full border border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
          <div>
            <label className="font-bold text-slate-700 block mb-1">Support elektron pochta</label>
            <input
              value={supportEmail}
              onChange={(e) => setSupportEmail(e.target.value)}
              placeholder="support@medqueue.uz"
              className="w-full border border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          {settingsMsg && <span className="text-xs font-semibold text-emerald-700">{settingsMsg}</span>}
          <button disabled={savingSettings} onClick={savePlatformSettings} className="btn-success text-xs ml-auto cursor-pointer">
            <Save className="w-4 h-4" />
            {savingSettings ? '...' : 'Saqlash'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="med-card p-5">
          <div className="flex justify-between"><span className="text-xs font-bold text-slate-500 uppercase">Kutayotganlar</span><Users className="w-5 h-5 text-sky-600" /></div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">{totalWaiting}</p>
        </div>
        <div className="med-card p-5">
          <div className="flex justify-between"><span className="text-xs font-bold text-slate-500 uppercase">Shifokorlar</span><Building2 className="w-5 h-5 text-teal-600" /></div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">{doctors.length}</p>
        </div>
        <div className="med-card p-5">
          <div className="flex justify-between"><span className="text-xs font-bold text-slate-500 uppercase">O'rtacha kutish</span><Clock className="w-5 h-5 text-amber-600" /></div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">11.4 daq</p>
        </div>
      </div>

      <div className="med-card overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <h2 className="text-sm font-bold text-slate-900">Xonalar monitoringi</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase font-bold text-[10px]">
              <tr>
                <th className="px-5 py-3.5">Xona</th>
                <th className="px-5 py-3.5">Shifokor</th>
                <th className="px-5 py-3.5">Joriy</th>
                <th className="px-5 py-3.5 text-center">Navbat</th>
                <th className="px-5 py-3.5 text-right">Kutish</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {doctors.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50/80">
                  <td className="px-5 py-4 font-mono font-bold">{doc.room_number}</td>
                  <td className="px-5 py-4">
                    <p className="font-bold text-slate-900">{doc.full_name}</p>
                    <span className="text-[11px] text-sky-700">{doc.specialty}</span>
                  </td>
                  <td className="px-5 py-4">
                    {doc.current_patient ? (
                      <span className="font-mono text-[11px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
                        {doc.current_patient.ticket_number} · {doc.current_patient.patient_name}
                      </span>
                    ) : (
                      <span className="text-slate-400 italic">Bo'sh</span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-center font-bold">{doc.waiting_count || 0}</td>
                  <td className="px-5 py-4 text-right">~{doc.est_wait_minutes || 0} daq</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isOfflineModalOpen && (
        <div className="modal-backdrop">
          <div className="modal-content p-6">
            <div className="flex justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-base font-bold">Offline chipta</h3>
              </div>
              <button onClick={() => setIsOfflineModalOpen(false)}>✕</button>
            </div>
            <div className="mt-4 space-y-3 text-xs text-slate-800">
              <input value={offlineName} onChange={(e) => setOfflineName(e.target.value)} placeholder="F.I.Sh *" className="w-full border rounded-xl p-2.5" />
              <input value={offlinePhone} onChange={(e) => setOfflinePhone(e.target.value)} placeholder="Telefon" className="w-full border rounded-xl p-2.5" />
              <select value={selectedDocId} onChange={(e) => setSelectedDocId(e.target.value)} className="w-full border rounded-xl p-2.5 bg-white">
                {doctors.map(d => (
                  <option key={d.id} value={d.id}>{d.full_name} — {d.specialty}</option>
                ))}
              </select>
              <input value={offlineNotes} onChange={(e) => setOfflineNotes(e.target.value)} placeholder="Izoh" className="w-full border rounded-xl p-2.5" />
            </div>
            <div className="mt-5 flex justify-end gap-3">
              <button onClick={() => setIsOfflineModalOpen(false)} className="btn-secondary text-xs">Bekor</button>
              <button disabled={isSubmitting} onClick={handleIssueOfflineTicket} className="btn-primary text-xs">
                {isSubmitting ? '...' : 'Chipta berish'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
