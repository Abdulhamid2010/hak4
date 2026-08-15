import React from 'react';
import { useAuth, DEMO_PROFILES } from '../../context/AuthContext';
import { Sparkles, RefreshCw } from 'lucide-react';
import { api } from '../../services/api';

export const RoleSwitcher = ({ onResetData }) => {
  const { activeRole, switchDemoRole } = useAuth();

  return (
    <div className="mq-rolebar text-white px-4 py-2 text-sm shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left side: Badge & Info */}
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 bg-cyan-500/20 text-cyan-300 font-semibold px-2.5 py-1 rounded-md text-xs border border-cyan-400/30">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            Hackathon Demo · WOW Mode
          </span>
          <span className="text-xs text-slate-400 hidden sm:inline">
            Rolni 1 click bilan almashtiring:
          </span>
        </div>

        {/* Center: Role Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {DEMO_PROFILES.map((p) => {
            const isActive = activeRole === p.role;
            return (
              <button
                key={p.role}
                onClick={() => switchDemoRole(p.role)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20 ring-2 ring-sky-300/40 font-bold'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <span>{p.icon}</span>
                <span>{p.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right side: Reset Demo Data */}
        <button
          onClick={onResetData}
          title="Demo ma'lumotlarni boshlang'ich holatga qaytarish"
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 bg-slate-800 hover:bg-slate-700 px-2.5 py-1.5 rounded-md transition-colors border border-slate-700 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Qayta tiklash</span>
        </button>
      </div>
    </div>
  );
};
