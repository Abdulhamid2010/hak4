import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { Activity } from 'lucide-react';
import { soundManager } from '../../utils/sound';
import { TVRadarBurst, TVLivePoll } from '../effects/TVEffects';
import { fireShockwave } from '../effects/Shockwave';

export const TVDisplayView = () => {
  const [time, setTime] = useState(new Date());
  const [doctors, setDoctors] = useState([]);
  const [radar, setRadar] = useState({ active: false, ticket: null });
  const [flipKey, setFlipKey] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const fetchDisplayData = async () => {
    try {
      const res = await api.getDoctors({ clinic_id: 'c-1' });
      if (res.success) {
        setDoctors(res.doctors || []);
      }
    } catch (e) {
      console.error("TV data fetch error:", e);
    }
  };

  useEffect(() => {
    fetchDisplayData();
    const interval = setInterval(fetchDisplayData, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleCalled = (e) => {
      const data = e.detail;
      setRadar({ active: true, ticket: data?.ticket_number });
      setFlipKey((k) => k + 1);
      soundManager.playCallChime();
      fireShockwave(null, '#34d399');
      fetchDisplayData();
      setTimeout(() => setRadar({ active: false, ticket: null }), 1600);
    };

    window.addEventListener('medqueue:patient_called', handleCalled);
    return () => window.removeEventListener('medqueue:patient_called', handleCalled);
  }, []);

  const activeRooms = doctors.filter(d => d.current_patient);

  return (
    <div className="tv-display-container flex flex-col justify-between">
      <TVRadarBurst active={radar.active} ticketNumber={radar.ticket} />

      <div className="flex items-center justify-between border-b border-cyan-500/20 pb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-cyan-400 text-slate-950 flex items-center justify-center font-black text-3xl shadow-lg shadow-cyan-500/40">
            <Activity className="w-10 h-10 stroke-[3]" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-white tracking-tight brand-display">
              Yunusobod 7-son Markaziy Poliklinika
            </h1>
            <p className="text-slate-400 font-semibold text-sm mt-1">
              Digital Signage · 3D Volumetric Radar · Live WebSocket
            </p>
          </div>
        </div>

        <div className="bg-slate-900/80 border border-cyan-500/30 px-6 py-3 rounded-2xl text-right backdrop-blur-md">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest block">Toshkent Vaqti</span>
          <span className="text-3xl font-black font-mono text-white tracking-wider">
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </span>
        </div>
      </div>

      <div className="my-8 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping"></span>
              NOW SERVING
            </h2>
            <span className="text-xs text-slate-500 font-bold">XONAGA MARHAMAT</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4" key={flipKey}>
            {activeRooms.length === 0 ? (
              <div className="col-span-2 p-12 glass-card text-center text-slate-500">
                Hozirda chaqirilgan bemorlar yo'q
              </div>
            ) : (
              activeRooms.map((doc) => (
                <div
                  key={doc.id}
                  className="glass-card p-6 border-emerald-500/60 shadow-2xl shadow-emerald-500/20 flex flex-col justify-between relative overflow-hidden flip-in"
                >
                  <div className="absolute top-0 right-0 bg-emerald-500 text-slate-950 text-xs font-black px-4 py-1.5 rounded-bl-2xl uppercase tracking-wider">
                    {doc.current_patient?.status === 'called' ? 'Chaqirildi' : 'Qabulda'}
                  </div>

                  <div>
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Chipta</span>
                    <div className="text-5xl font-black font-mono text-emerald-400 tracking-tight mt-1">
                      {doc.current_patient?.ticket_number}
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-white">{doc.full_name}</p>
                      <span className="text-xs text-slate-400">{doc.specialty}</span>
                    </div>
                    <div className="bg-emerald-950/80 border border-emerald-600/40 text-emerald-300 font-mono font-extrabold text-lg px-4 py-2 rounded-xl">
                      {doc.room_number}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <TVLivePoll />

          <div className="space-y-3">
            <h2 className="text-base font-extrabold text-slate-300 uppercase tracking-wider">
              NAVBATDAGILAR
            </h2>
            <div className="glass-card p-5 space-y-3">
              {doctors.map((doc) => (
                <div
                  key={doc.id}
                  className="p-3 bg-slate-950/60 rounded-2xl border border-white/10 flex items-center justify-between"
                >
                  <div>
                    <p className="text-xs font-bold text-slate-200">{doc.specialty}</p>
                    <span className="text-[11px] text-slate-400">{doc.room_number}</span>
                  </div>
                  <span className="text-xs font-bold text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-lg border border-amber-400/20">
                    {doc.waiting_count || 0} kishi
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card px-6 py-4 flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-3">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="font-semibold text-slate-300">
            MedQueue Tashkent — 3D Cyber Digital Signage
          </span>
        </div>
        <span className="font-mono text-cyan-500/80 font-bold">
          LIVE · RADAR · QR POLL
        </span>
      </div>
    </div>
  );
};
