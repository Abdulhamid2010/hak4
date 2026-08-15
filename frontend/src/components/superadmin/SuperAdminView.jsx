import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import {
  ShieldAlert,
  Building2,
  Users,
  Clock,
  TrendingUp,
  Award,
  CheckCircle2,
  BarChart3,
  MapPin
} from 'lucide-react';

export const SuperAdminView = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const res = await api.getAnalyticsSummary();
      if (res.success) {
        setData(res);
      }
    } catch (e) {
      console.error("Analytics fetch error:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="py-16 text-center text-slate-400 text-sm">
        Toshkent shahar statistikasi yuklanmoqda...
      </div>
    );
  }

  const summary = data?.summary || {};
  const clinics = data?.clinics_overview || [];
  const hourly = data?.hourly_traffic || [];

  return (
    <div className="space-y-6">
      <div className="mq-hero text-white">
        <div className="mq-hero-glow" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-3xl">
              👑
            </div>
            <div>
              <h1 className="text-lg font-bold brand-display">SSV · AI Predictive Analytics</h1>
              <p className="text-xs text-slate-300 mt-0.5">
                Toshkent tumanlari · mavsumiy kasalliklar xaritasi · live KPI
              </p>
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-right backdrop-blur">
            <span className="text-[10px] text-cyan-300 font-bold uppercase block">Qanoatlanish</span>
            <span className="text-xl font-black text-emerald-400">{summary.patient_satisfaction_rate || '96.4%'}</span>
          </div>
        </div>
      </div>

      {/* Predictive district heat map (UI) */}
      <div className="med-card p-5">
        <h2 className="text-sm font-bold text-slate-900 mb-1">Mavsumiy kasalliklar · tuman heat map</h2>
        <p className="text-xs text-slate-500 mb-4">AI predictive overlay (demo)</p>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {[
            { d: 'Yunusobod', v: 78, c: '#f43f5e' },
            { d: 'Chilonzor', v: 64, c: '#fbbf24' },
            { d: 'Olmazor', v: 52, c: '#38bdf8' },
            { d: 'Shayxontohur', v: 41, c: '#2dd4bf' },
            { d: "Mirzo Ulug'bek", v: 58, c: '#a78bfa' },
          ].map((x) => (
            <div
              key={x.d}
              className="rounded-xl p-3 border border-white/10 text-center"
              style={{ background: `${x.c}22`, boxShadow: `inset 0 0 30px ${x.c}33` }}
            >
              <span className="text-[10px] font-bold text-slate-700 block">{x.d}</span>
              <span className="text-lg font-black mt-1 block" style={{ color: x.c }}>{x.v}%</span>
              <span className="text-[9px] text-slate-500">risk index</span>
            </div>
          ))}
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="med-card p-5">
          <span className="text-xs font-bold text-slate-500 uppercase">Bugungi Jami Navbatlar</span>
          <p className="text-2xl font-black text-slate-900 mt-2">{summary.total_tickets || 24} ta</p>
          <span className="text-[11px] text-emerald-600 font-semibold mt-1 block">Toshkent shahar bo'yicha</span>
        </div>

        <div className="med-card p-5">
          <span className="text-xs font-bold text-slate-500 uppercase">O'rtacha Kutish Vaqti</span>
          <p className="text-2xl font-black text-sky-600 mt-2">{summary.avg_wait_minutes || 11.4} daqiqa</p>
          <span className="text-[11px] text-slate-500 mt-1 block">-35% o'tgan oydan yaxshiroq</span>
        </div>

        <div className="med-card p-5">
          <span className="text-xs font-bold text-slate-500 uppercase">Faol Shifokorlar</span>
          <p className="text-2xl font-black text-teal-600 mt-2">{summary.active_doctors_count || 18} nafar</p>
          <span className="text-[11px] text-slate-500 mt-1 block">5 ta poliklinikada</span>
        </div>

        <div className="med-card p-5">
          <span className="text-xs font-bold text-slate-500 uppercase">Elektron Retseptlar</span>
          <p className="text-2xl font-black text-emerald-600 mt-2">{summary.prescriptions_count || 12} ta</p>
          <span className="text-[11px] text-emerald-700 font-semibold mt-1 block">Yopilgan: {summary.prescriptions_closed || 4} ta</span>
        </div>
      </div>

      {/* Clinics Table */}
      <div className="med-card overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-slate-900">Toshkent Klinikalarining Samaradorligi</h2>
            <p className="text-xs text-slate-500">Tumanlar va klinika turlari bo'yicha navbat statistikasi</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase font-bold text-[10px] border-b border-slate-200">
              <tr>
                <th className="px-5 py-3.5">Klinika Nomi</th>
                <th className="px-5 py-3.5">Tuman</th>
                <th className="px-5 py-3.5">Turi</th>
                <th className="px-5 py-3.5 text-center">Bugungi Qabullar</th>
                <th className="px-5 py-3.5 text-center">Kutayotganlar</th>
                <th className="px-5 py-3.5 text-right">O'rtacha Kutish</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {clinics.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-4 font-bold text-slate-900">
                    {c.name}
                  </td>
                  <td className="px-5 py-4 text-slate-600 font-medium">
                    {c.district}
                  </td>
                  <td className="px-5 py-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      c.type === 'Davlat' ? 'bg-sky-100 text-sky-800' : 'bg-purple-100 text-purple-800'
                    }`}>
                      {c.type}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-center font-bold text-slate-800">
                    {c.total_today || 0}
                  </td>
                  <td className="px-5 py-4 text-center">
                    <span className={`font-bold px-2 py-0.5 rounded-md text-xs ${
                      c.waiting > 0 ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {c.waiting || 0}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right font-medium text-slate-700">
                    {c.avg_wait}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Hourly Traffic Bars */}
      <div className="med-card p-6 border-slate-200">
        <h2 className="text-sm font-bold text-slate-900 mb-1">
          Soatlar Bo'yicha Toshkent Poliklinikalaridagi Bemorlar Oqimi
        </h2>
        <p className="text-xs text-slate-500 mb-6">Yuklama cho'qqisi: 10:00 - 11:00 oraliqda kuzatilmoqda</p>

        <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 items-end h-40 pt-4">
          {hourly.map((h, i) => {
            const heightPct = Math.min(100, (h.patients / 50) * 100);
            return (
              <div key={i} className="flex flex-col items-center gap-2 h-full justify-end">
                <span className="text-[10px] font-bold text-slate-600">{h.patients}</span>
                <div
                  style={{ height: `${heightPct}%` }}
                  className="w-full rounded-t-lg bg-gradient-to-t from-sky-600 to-teal-400 transition-all shadow-sm"
                ></div>
                <span className="text-[10px] font-medium text-slate-400">{h.hour}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
