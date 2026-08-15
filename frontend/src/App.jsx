import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { RoleSwitcher } from './components/common/RoleSwitcher';
import { Header } from './components/common/Header';
import { PatientView } from './components/patient/PatientView';
import { PrescriptionsView } from './components/patient/PrescriptionsView';
import { HistoryView } from './components/patient/HistoryView';
import { DoctorView } from './components/doctor/DoctorView';
import { AdminView } from './components/admin/AdminView';
import { PharmacyView } from './components/pharmacy/PharmacyView';
import { SuperAdminView } from './components/superadmin/SuperAdminView';
import { TVDisplayView } from './components/signage/TVDisplayView';
import { CyberGridBackground } from './components/effects/CyberGridBackground';
import { CursorSpotlight } from './components/effects/CursorSpotlight';
import { ShockwaveHost } from './components/effects/Shockwave';
import { socketService } from './services/socket';
import { soundManager } from './utils/sound';
import { api } from './services/api';

function MainApp() {
  const { activeRole, currentUser } = useAuth();
  const [patientTab, setPatientTab] = useState('queue');
  const [notifications, setNotifications] = useState([
    {
      id: 'n-init-1',
      title: 'Xush kelibsiz!',
      message: 'MedQueue Tashkent — 3D cyber navbat ekotizimiga xush kelibsiz.',
      sent_at: new Date().toISOString()
    }
  ]);

  useEffect(() => {
    socketService.connect();

    const unsubQueue = socketService.on('queue:update', (data) => {
      window.dispatchEvent(new CustomEvent('medqueue:update', { detail: data }));
    });

    const unsubCalled = socketService.on('patient:called', (data) => {
      window.dispatchEvent(new CustomEvent('medqueue:patient_called', { detail: data }));

      setNotifications(prev => [
        {
          id: `n-${Date.now()}`,
          title: `Qabulga chaqirildi!`,
          message: `${data.ticket_number} raqamli bemor ${data.room_number}-xonaga (${data.doctor_name}) chaqirildi.`,
          sent_at: new Date().toISOString()
        },
        ...prev
      ]);

      if (currentUser?.id === data.patient_id || activeRole === 'PATIENT') {
        soundManager.playCallChime();
        soundManager.speak(`${data.ticket_number} raqamli bemor, ${data.room_number}-xonaga marhamat!`);
      }
    });

    return () => {
      unsubQueue();
      unsubCalled();
    };
  }, [currentUser, activeRole]);

  const handleResetData = async () => {
    if (confirm("Demo ma'lumotlarni dastlabki holatiga qaytarmoqchimisiz?")) {
      try {
        await api.resetDemoData();
        soundManager.playSuccessChime();
        window.dispatchEvent(new CustomEvent('medqueue:update', { detail: { type: 'RESET' } }));
        alert("Demo ma'lumotlar muvaffaqiyatli tiklandi!");
      } catch (e) {
        alert("Xatolik: " + e.message);
      }
    }
  };

  const isTV = activeRole === 'TV_DISPLAY';
  const shellClass = isTV || activeRole === 'SUPER_ADMIN'
    ? 'app-shell'
    : 'app-shell app-shell--light';

  if (isTV) {
    return (
      <>
        <CyberGridBackground intensity={1.2} />
        <CursorSpotlight />
        <ShockwaveHost />
        <div className="app-shell min-h-screen">
          <RoleSwitcher onResetData={handleResetData} />
          <TVDisplayView />
        </div>
      </>
    );
  }

  return (
    <>
      <CyberGridBackground intensity={0.85} />
      <CursorSpotlight />
      <ShockwaveHost />
      <div className={`${shellClass} flex flex-col`}>
        <RoleSwitcher onResetData={handleResetData} />
        <Header
          notifications={notifications}
          activeTab={patientTab}
          setActiveTab={setPatientTab}
        />

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {activeRole === 'PATIENT' && (
            <div className="flip-in">
              {patientTab === 'queue' && <PatientView />}
              {patientTab === 'prescriptions' && <PrescriptionsView />}
              {patientTab === 'history' && <HistoryView />}
            </div>
          )}

          {activeRole === 'DOCTOR' && <div className="flip-in"><DoctorView /></div>}
          {activeRole === 'CLINIC_ADMIN' && <div className="flip-in"><AdminView /></div>}
          {activeRole === 'PHARMACIST' && <div className="flip-in"><PharmacyView /></div>}
          {activeRole === 'SUPER_ADMIN' && <div className="flip-in"><SuperAdminView /></div>}
        </main>

        <footer className="mq-footer py-6 text-center text-xs">
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p>© 2026 MedQueue Tashkent — Abdulhamid · Hackathon</p>
            <div className="flex items-center gap-4 opacity-70">
              <span>Three.js WebGL</span>
              <span>•</span>
              <span>GSAP Motion</span>
              <span>•</span>
              <span>Web Audio FX</span>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
