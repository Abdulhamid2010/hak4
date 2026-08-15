import React, { useState, useEffect } from 'react';
import { FileText, Calendar, User, Stethoscope, TestTube, CheckCircle2, ChevronRight } from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export const HistoryView = () => {
  const { currentUser } = useAuth();
  const [history, setHistory] = useState({ records: [], prescriptions: [], pastTickets: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      if (!currentUser?.id) return;
      try {
        setLoading(true);
        const res = await api.getPatientHistory(currentUser.id);
        if (res.success) {
          setHistory(res);
        }
      } catch (e) {
        console.error("History fetch error:", e);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, [currentUser]);

  if (loading) {
    return (
      <div className="py-16 text-center text-slate-400 text-sm">
        Tibbiy tarix yuklanmoqda...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-teal-900 to-sky-900 rounded-2xl p-6 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-lg shadow-teal-950/10">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-white/10 backdrop-blur rounded-xl">
              <FileText className="w-5 h-5 text-teal-300" />
            </div>
            <h2 className="text-lg font-bold">Raqamli Tibbiy Pasport & Tarix</h2>
          </div>
          <p className="text-xs text-teal-200/80 mt-1 max-w-xl leading-relaxed">
            Sizning barcha poliklinika va xususiy klinikalardagi ko'rik natijalari, shifokor xulosalari va tahlillaringiz yagona xavfsiz reyestrda jamlangan.
          </p>
        </div>
      </div>

      {history.records?.length === 0 ? (
        <div className="med-card p-12 text-center">
          <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-sm font-bold text-slate-700">Tibbiy yozuvlar mavjud emas</h3>
          <p className="text-xs text-slate-400 mt-1">Shifokor ko'rigidan o'tganingizdan so'ng xulosalar shu yerda saqlanadi</p>
        </div>
      ) : (
        <div className="space-y-4">
          {history.records.map((rec) => (
            <div key={rec.id} className="med-card p-6 border-slate-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-teal-50 text-teal-700 border border-teal-200">
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{rec.diagnosis}</h3>
                    <p className="text-xs text-slate-500">{rec.doctor_name} • {rec.clinic_name} ({rec.specialty})</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(rec.date).toLocaleDateString('uz-UZ', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
              </div>

              {/* Details grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 text-xs">
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
                  <span className="font-bold text-slate-700 block mb-1">Bemor shikoyatlari:</span>
                  <p className="text-slate-600 leading-relaxed">{rec.symptoms}</p>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
                  <span className="font-bold text-slate-700 block mb-1">Shifokor tavsiyasi & Ko'rsatmalar:</span>
                  <p className="text-slate-600 leading-relaxed">{rec.doctor_notes}</p>
                </div>
              </div>

              {/* Lab results & RX Link */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                {rec.lab_results && (
                  <div className="flex items-center gap-1.5 text-slate-600">
                    <TestTube className="w-4 h-4 text-purple-600" />
                    <span>Tahlil: <strong className="text-slate-800">{rec.lab_results}</strong></span>
                  </div>
                )}

                {rec.prescription_code && (
                  <div className="flex items-center gap-1.5 text-sky-700 font-semibold bg-sky-50 px-2.5 py-1 rounded-md border border-sky-200">
                    <span>Biriktirilgan retsept:</span>
                    <span className="font-mono font-bold">{rec.prescription_code}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
