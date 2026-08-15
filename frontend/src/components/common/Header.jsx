import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Activity, Bell, Volume2, VolumeX } from 'lucide-react';
import { soundManager } from '../../utils/sound';

export const Header = ({ notifications = [], activeTab, setActiveTab }) => {
  const { currentUser, activeRole } = useAuth();
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundManager.setEnabled(next);
    if (next) soundManager.playClick();
  };

  return (
    <header className="mq-header sticky top-0 z-40 backdrop-blur-xl bg-slate-950/80 border-b border-cyan-500/20 shadow-lg shadow-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand & Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 via-teal-400 to-emerald-400 flex items-center justify-center text-slate-950 shadow-lg shadow-cyan-500/30">
              <Activity className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="brand-display font-extrabold text-lg text-white tracking-tight">MedQueue</span>
                <span className="bg-cyan-500/20 text-cyan-300 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider border border-cyan-400/30">
                  Tashkent
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">AI · Smart Navbat & E-Retsept</p>
            </div>
          </div>

          {/* Patient navigation tabs if role is PATIENT */}
          {activeRole === 'PATIENT' && (
            <div className="hidden md:flex items-center gap-1.5 bg-slate-900/80 border border-slate-700/60 p-1 rounded-xl">
              <button
                onClick={() => setActiveTab('queue')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === 'queue'
                    ? 'bg-gradient-to-r from-sky-500 to-teal-500 text-white shadow-md shadow-sky-500/25 font-bold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                Navbat Olish & Chipta
              </button>
              <button
                onClick={() => setActiveTab('prescriptions')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === 'prescriptions'
                    ? 'bg-gradient-to-r from-sky-500 to-teal-500 text-white shadow-md shadow-sky-500/25 font-bold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                Retseptlar (RX)
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === 'history'
                    ? 'bg-gradient-to-r from-sky-500 to-teal-500 text-white shadow-md shadow-sky-500/25 font-bold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                Tibbiy Tarix
              </button>
            </div>
          )}

          {/* Right Actions & User Profile */}
          <div className="flex items-center gap-3">
            {/* Sound Toggle */}
            <button
              onClick={toggleSound}
              title={soundEnabled ? "Ovozli bildirishnomalar yoqilgan" : "Ovoz o'chirilgan"}
              className="p-2 text-slate-300 hover:text-white hover:bg-slate-800/80 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-slate-700"
            >
              {soundEnabled ? (
                <Volume2 className="w-5 h-5 text-cyan-400" />
              ) : (
                <VolumeX className="w-5 h-5 text-slate-500" />
              )}
            </button>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotifDropdown(!showNotifDropdown)}
                className="p-2 text-slate-300 hover:text-white hover:bg-slate-800/80 rounded-lg transition-colors relative cursor-pointer border border-transparent hover:border-slate-700"
              >
                <Bell className="w-5 h-5" />
                {notifications.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-400 rounded-full ring-2 ring-slate-900 animate-pulse"></span>
                )}
              </button>

              {/* Notification Popover */}
              {showNotifDropdown && (
                <div className="absolute right-0 mt-2 w-80 bg-slate-900/95 backdrop-blur-2xl rounded-2xl shadow-2xl border border-slate-700/80 py-2 z-50">
                  <div className="px-4 py-2 border-b border-slate-800 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-200">Bildirishnomalar</span>
                    <span className="text-[10px] text-cyan-300 font-semibold bg-cyan-500/20 border border-cyan-500/30 px-2 py-0.5 rounded-full">
                      Jonli
                    </span>
                  </div>
                  <div className="max-h-64 overflow-y-auto divide-y divide-slate-800/60">
                    {notifications.length === 0 ? (
                      <p className="text-xs text-slate-400 px-4 py-6 text-center">Yangi bildirishnomalar yo'q</p>
                    ) : (
                      notifications.map((n) => (
                        <div key={n.id} className="px-4 py-2.5 hover:bg-slate-800/50 text-xs transition-colors">
                          <p className="font-semibold text-white">{n.title}</p>
                          <p className="text-slate-300 mt-0.5 text-[11px] leading-relaxed">{n.message}</p>
                          <span className="text-[10px] text-slate-500 mt-1 block">
                            {new Date(n.sent_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Current Profile Card */}
            <div className="flex items-center gap-2.5 pl-3 border-l border-slate-800">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-teal-500 border border-cyan-400/30 flex items-center justify-center text-slate-950 font-bold text-sm shadow-md shadow-sky-500/20">
                {currentUser?.full_name ? currentUser.full_name.charAt(0) : 'U'}
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-xs font-bold text-white leading-tight">
                  {currentUser?.full_name || 'Foydalanuvchi'}
                </p>
                <div className="flex items-center gap-1 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span className="text-[10px] text-cyan-300 font-semibold uppercase tracking-wider">
                    {activeRole}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
