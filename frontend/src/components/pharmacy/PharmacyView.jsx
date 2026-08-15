import React, { useState } from 'react';
import { api } from '../../services/api';
import {
  Search,
  CheckCircle2,
  AlertCircle,
  PackageCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundManager } from '../../utils/sound';
import { LaserScanner } from '../effects/LaserScanner';
import { fireShockwave } from '../effects/Shockwave';

export const PharmacyView = () => {
  const [rxCode, setRxCode] = useState('RX-78945');
  const [prescription, setPrescription] = useState(null);
  const [loading, setLoading] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [scanSuccess, setScanSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSearch = async (codeToSearch, evt) => {
    const query = codeToSearch || rxCode;
    if (!query.trim()) return;

    try {
      setLoading(true);
      setScanning(true);
      setScanSuccess(false);
      setErrorMsg('');
      setSuccessMsg('');
      soundManager.playScanBeep();
      if (evt) fireShockwave(evt, '#2dd4bf');

      // Brief scan animation
      await new Promise((r) => setTimeout(r, 900));

      const res = await api.verifyPrescription(query.trim());
      if (res.success) {
        setPrescription(res.prescription);
        setScanSuccess(true);
        soundManager.playNeonBlip();
      }
    } catch (e) {
      setPrescription(null);
      setErrorMsg(e.message || "Retsept topilmadi");
      setScanSuccess(false);
    } finally {
      setLoading(false);
      setScanning(false);
    }
  };

  const handleClosePrescription = async (e) => {
    if (!prescription) return;
    try {
      setLoading(true);
      const res = await api.closePrescription(prescription.code, {
        pharmacy_name: "Grand Pharm Yunusobod"
      });
      if (res.success) {
        soundManager.playSuccessChime();
        setScanSuccess(true);
        fireShockwave(e, '#fbbf24');
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.55 },
          colors: ['#34d399', '#22d3ee', '#fbbf24']
        });
        setSuccessMsg("Retsept muvaffaqiyatli yopildi — 3D Particle Explosion!");
        setPrescription(res.prescription);
      }
    } catch (err) {
      alert("Xatolik: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="mq-hero text-white">
        <div className="mq-hero-glow" />
        <div className="relative z-10 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur flex items-center justify-center text-2xl border border-white/20">
            💊
          </div>
          <div>
            <h1 className="text-lg font-bold brand-display">Dorixona · Holographic 3D QR Scanner</h1>
            <p className="text-xs text-teal-100/80 mt-0.5">
              Volumetric laser mesh · RX verify · Dispense explosion
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="med-card p-5">
          <LaserScanner scanning={scanning || loading} success={scanSuccess} />
          <p className="text-[10px] text-center text-slate-400 mt-2 font-mono tracking-wider">
            VOLUMETRIC LASER MESH SCAN
          </p>
        </div>

        <div className="med-card p-6">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
            Retsept kodi (RX)
          </label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="RX-78945"
                value={rxCode}
                onChange={(e) => setRxCode(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-10 pr-4 py-3 text-sm font-mono font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 uppercase tracking-wider"
              />
            </div>
            <button
              disabled={loading}
              onClick={(e) => handleSearch(undefined, e)}
              className="btn-primary text-xs px-5 bg-teal-600 hover:bg-teal-700"
            >
              Skanerlash
            </button>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500 mt-3">
            <span>Demo:</span>
            <button
              onClick={(e) => { setRxCode('RX-78945'); handleSearch('RX-78945', e); }}
              className="underline hover:text-teal-700 font-mono font-bold cursor-pointer"
            >
              RX-78945
            </button>
            <span>•</span>
            <button
              onClick={(e) => { setRxCode('RX-91240'); handleSearch('RX-91240', e); }}
              className="underline hover:text-teal-700 font-mono font-bold cursor-pointer"
            >
              RX-91240
            </button>
          </div>
        </div>
      </div>

      {errorMsg && (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-center gap-2 max-w-xl mx-auto">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2 max-w-xl mx-auto flip-in">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
          <span className="font-bold">{successMsg}</span>
        </div>
      )}

      {prescription && (
        <div className="med-card p-6 max-w-3xl mx-auto flip-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-mono font-black text-xl text-teal-800 bg-teal-50 px-3 py-1 rounded-lg border border-teal-200">
                  {prescription.code}
                </span>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                  prescription.status === 'open'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-slate-100 text-slate-600'
                }`}>
                  {prescription.status === 'open' ? 'OCHIQ — BERISH MUMKIN' : 'YOPILGAN'}
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900 mt-2">Bemor: {prescription.patient_name}</h3>
              <p className="text-xs text-slate-500">Tashxis: {prescription.diagnosis}</p>
            </div>
            <div className="text-right text-xs text-slate-500 space-y-0.5">
              <p className="font-semibold text-slate-700">{prescription.doctor_name}</p>
              <p>{prescription.clinic_name}</p>
            </div>
          </div>

          <div className="mt-5 space-y-2.5">
            {prescription.items?.map((item, idx) => (
              <div key={idx} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-teal-100 text-teal-800 text-xs font-bold flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <div>
                    <span className="text-xs font-bold text-slate-900">{item.name}</span>
                    <p className="text-[11px] text-slate-600 mt-0.5">{item.dosage}</p>
                  </div>
                </div>
                <div className="text-right text-xs">
                  <span className="bg-white px-2.5 py-1 rounded-md border border-slate-200 font-bold text-slate-800 block">
                    {item.count}
                  </span>
                  <span className="text-[10px] text-slate-400 mt-0.5 block">{item.duration}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
            <div className="text-xs text-slate-500">
              {prescription.status === 'closed' ? (
                <span className="text-emerald-700 font-semibold">
                  Berilgan: {prescription.dispensed_by || 'Grand Pharm'}
                </span>
              ) : (
                <span>Doza va miqdorni tekshiring</span>
              )}
            </div>
            {prescription.status === 'open' && (
              <button
                disabled={loading}
                onClick={handleClosePrescription}
                className="btn-success text-xs py-2.5 px-5"
              >
                <PackageCheck className="w-4 h-4" />
                <span>Dispense + Explosion</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
