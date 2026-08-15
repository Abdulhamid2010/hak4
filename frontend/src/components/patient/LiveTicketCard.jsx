import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Clock, User, MapPin, AlertCircle, CheckCircle2, XCircle, BellRing, ChevronRight } from 'lucide-react';
import { api } from '../../services/api';

export const LiveTicketCard = ({ ticket, onCancel, onRefresh }) => {
  if (!ticket) return null;

  const isCalled = ticket.status === 'called';
  const isInProgress = ticket.status === 'in_progress';
  const isWaiting = ticket.status === 'waiting';
  const isDone = ticket.status === 'done';

  const handleCancel = async () => {
    if (confirm("Haqiqatan ham navbatni bekor qilmoqchimisiz?")) {
      try {
        await api.cancelTicket(ticket.id);
        if (onRefresh) onRefresh();
      } catch (e) {
        alert("Xatolik: " + e.message);
      }
    }
  };

  return (
    <div className={`med-card relative overflow-hidden transition-all ${
      isCalled 
        ? 'ring-4 ring-emerald-500 bg-gradient-to-br from-emerald-50 via-white to-sky-50 shadow-xl shadow-emerald-500/10' 
        : isInProgress
        ? 'ring-2 ring-sky-500 bg-sky-50/50'
        : 'border-slate-200'
    }`}>
      {/* Top Banner if Called */}
      {isCalled && (
        <div className="bg-emerald-600 text-white px-4 py-2 text-xs font-bold flex items-center justify-between animate-pulse">
          <div className="flex items-center gap-2">
            <BellRing className="w-4 h-4" />
            <span>SIZNING NAVBATINGIZ KELDI! QABULGA KIRING</span>
          </div>
          <span className="bg-white text-emerald-700 px-2 py-0.5 rounded text-[11px] font-black">
            {ticket.room_number}-XONA
          </span>
        </div>
      )}

      {/* Main Ticket Layout */}
      <div className="p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          {/* Left: Ticket Number & Doctor */}
          <div className="flex items-start gap-4">
            <div className="bg-gradient-to-tr from-sky-600 to-teal-600 text-white px-4 py-3 rounded-2xl text-center shadow-md shadow-sky-500/20 min-w-[90px]">
              <span className="text-[10px] font-medium uppercase tracking-wider text-sky-100 block">Chipta</span>
              <span className="text-2xl font-black font-mono tracking-tight">{ticket.ticket_number}</span>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                  isCalled ? 'bg-emerald-100 text-emerald-800' :
                  isInProgress ? 'bg-sky-100 text-sky-800' :
                  isWaiting ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700'
                }`}>
                  {isCalled ? '🟢 QABULGA CHAQIRILDI' :
                   isInProgress ? '🔵 QABUL DAVOM ETMOQDA' :
                   isWaiting ? '🟡 NAVBATDA KUTILMOQDA' : '⚪ YAKUNLANDI'}
                </span>
                <span className="text-xs text-slate-400 font-mono">ID: #{ticket.id.slice(-5)}</span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 mt-1">{ticket.doctor_name}</h3>
              <p className="text-xs text-slate-500 font-medium">{ticket.specialty} • {ticket.clinic_name}</p>
            </div>
          </div>

          {/* Right: Room & Position Indicator */}
          <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
            <div className="text-center px-2">
              <span className="text-[11px] text-slate-500 font-medium block">Xona raqami</span>
              <span className="text-base font-bold text-slate-900">{ticket.room_number}</span>
            </div>

            <div className="h-8 w-px bg-slate-200"></div>

            <div className="text-center px-2">
              <span className="text-[11px] text-slate-500 font-medium block">Sizdan oldin</span>
              <span className="text-base font-extrabold text-sky-600">
                {ticket.people_ahead !== undefined ? ticket.people_ahead : Math.max(0, (ticket.queue_position || 1) - 1)} kishi
              </span>
            </div>

            <div className="h-8 w-px bg-slate-200"></div>

            <div className="text-center px-2">
              <span className="text-[11px] text-slate-500 font-medium block">Taxminiy kutish</span>
              <span className="text-base font-bold text-slate-900 flex items-center justify-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                ~{ticket.estimated_wait_minutes || 5} daqiqa
              </span>
            </div>
          </div>
        </div>

        {/* Footer Details: QR & Actions */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-1 bg-white border border-slate-200 rounded-lg shadow-sm">
              <QRCodeSVG value={`MEDQUEUE:${ticket.ticket_number}:${ticket.id}`} size={44} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-700">Raqamli Chipta QR kodi</p>
              <p className="text-[11px] text-slate-400">Klinika terminalida skanerlash uchun</p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            {isWaiting && (
              <button
                onClick={handleCancel}
                className="btn-danger-outline text-xs"
              >
                <XCircle className="w-4 h-4" />
                Navbatni bekor qilish
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
