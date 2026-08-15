import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Pill, CheckCircle2, Clock, MapPin, Download, ShieldCheck, QrCode } from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export const PrescriptionsView = () => {
  const { currentUser } = useAuth();
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRx, setSelectedRx] = useState(null);

  const fetchPrescriptions = async () => {
    if (!currentUser?.id) return;
    try {
      setLoading(true);
      const res = await api.getPatientPrescriptions(currentUser.id);
      if (res.success) {
        setPrescriptions(res.prescriptions || []);
        if (res.prescriptions?.length > 0 && !selectedRx) {
          setSelectedRx(res.prescriptions[0]);
        }
      }
    } catch (e) {
      console.error("Prescriptions fetch error:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrescriptions();
  }, [currentUser]);

  if (loading) {
    return (
      <div className="py-16 text-center text-slate-400 text-sm">
        Elektron retseptlar yuklanmoqda...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-sky-900 to-indigo-900 rounded-2xl p-6 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-lg shadow-sky-950/10">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-white/10 backdrop-blur rounded-xl">
              <Pill className="w-5 h-5 text-sky-300" />
            </div>
            <h2 className="text-lg font-bold">Raqamli Retseptlar Portali (E-Prescription)</h2>
          </div>
          <p className="text-xs text-sky-200/80 mt-1 max-w-xl leading-relaxed">
            Shifokoringiz yozib bergan retseptlar QR kod va unikal RX-kod orqali saqlanadi. Istalgan Toshkent dorixonasida ushbu kodni ko'rsatib dori vositalarini olishingiz mumkin.
          </p>
        </div>
      </div>

      {prescriptions.length === 0 ? (
        <div className="med-card p-12 text-center">
          <Pill className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-sm font-bold text-slate-700">Sizda hali retseptlar yo'q</h3>
          <p className="text-xs text-slate-400 mt-1">Shifokor ko'rigidan so'ng retseptlar bu yerda avtomatik paydo bo'ladi</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Prescriptions List */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Retseptlar ro'yxati</h3>
            {prescriptions.map((rx) => {
              const isOpen = rx.status === 'open';
              const isSelected = selectedRx?.id === rx.id;

              return (
                <div
                  key={rx.id}
                  onClick={() => setSelectedRx(rx)}
                  className={`med-card p-4 cursor-pointer transition-all ${
                    isSelected ? 'ring-2 ring-sky-500 border-sky-300 bg-sky-50/40' : 'hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-sm text-slate-900">{rx.code}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isOpen ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {isOpen ? '🟢 OCHIQ (BERILMAGAN)' : '⚪ BERILGAN'}
                    </span>
                  </div>

                  <p className="text-xs font-semibold text-slate-800 mt-2">{rx.diagnosis}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{rx.doctor_name} • {rx.clinic_name}</p>

                  <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                    <span>{rx.items?.length || 0} ta dori vositasi</span>
                    <span>{new Date(rx.issued_at).toLocaleDateString()}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Selected Prescription Detailed Card */}
          {selectedRx && (
            <div className="lg:col-span-2 med-card p-6 border-slate-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-black text-xl text-sky-700 bg-sky-50 px-3 py-1 rounded-lg border border-sky-200">
                      {selectedRx.code}
                    </span>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                      selectedRx.status === 'open'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {selectedRx.status === 'open' ? '🟢 Dorixonadan olish mumkin' : '⚪ Dorixonada berilgan'}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mt-2">{selectedRx.diagnosis}</h3>
                  <p className="text-xs text-slate-500">{selectedRx.doctor_name} • {selectedRx.clinic_name}</p>
                </div>

                <div className="flex flex-col items-center p-3 bg-slate-50 rounded-xl border border-slate-200/80">
                  <QRCodeSVG value={`RX:${selectedRx.code}`} size={70} />
                  <span className="text-[10px] font-mono text-slate-500 mt-1 font-semibold">RX QR KOD</span>
                </div>
              </div>

              {/* Prescribed medicines */}
              <div className="mt-5">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                  Tayinlangan dori vositalari
                </h4>

                <div className="space-y-2.5">
                  {selectedRx.items?.map((item, idx) => (
                    <div key={idx} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-sky-100 text-sky-700 text-xs font-bold flex items-center justify-center">
                            {idx + 1}
                          </span>
                          <span className="text-sm font-bold text-slate-900">{item.name}</span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1 pl-7">
                          Qabul qilish tartibi: <span className="font-semibold">{item.dosage}</span>
                        </p>
                      </div>

                      <div className="text-right text-xs">
                        <span className="bg-white px-2.5 py-1 rounded-md border border-slate-200 font-semibold text-slate-700 block">
                          {item.count}
                        </span>
                        <span className="text-[10px] text-slate-400 mt-1 block">Muddati: {item.duration}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Status info */}
              <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
                <span>Berilgan sana: {new Date(selectedRx.issued_at).toLocaleString()}</span>
                {selectedRx.dispensed_by && (
                  <span className="font-semibold text-emerald-700">
                    Berildi: {selectedRx.dispensed_by} ({new Date(selectedRx.dispensed_at).toLocaleDateString()})
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
