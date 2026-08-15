import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api.js';
import { socketService } from '../services/socket.js';

const AuthContext = createContext();

export const DEMO_PROFILES = [
  {
    role: 'PATIENT',
    label: 'Bemor (Azizbek)',
    icon: '👤',
    user_id: 'u-patient-1',
    name: 'Azizbek Karimov',
    subtext: '+998 90 123-45-67'
  },
  {
    role: 'DOCTOR',
    label: 'Shifokor (Dr. Rahimova)',
    icon: '👨‍⚕️',
    user_id: 'u-doctor-1',
    doctor_id: 'doc-1',
    name: 'Dr. Nigora Rahimova',
    subtext: 'Kardiolog • 204-xona'
  },
  {
    role: 'CLINIC_ADMIN',
    label: 'Klinika Admin',
    icon: '🏥',
    user_id: 'u-admin-1',
    clinic_id: 'c-1',
    name: 'Jasur Aliyev (Admin)',
    subtext: 'Yunusobod 7-Poliklinika'
  },
  {
    role: 'PHARMACIST',
    label: 'Dorixona (Grand Pharm)',
    icon: '💊',
    user_id: 'u-pharmacist-1',
    name: 'Grand Pharm Yunusobod',
    subtext: 'Retsept tekshirish va berish'
  },
  {
    role: 'SUPER_ADMIN',
    label: 'Super Admin',
    icon: '👑',
    user_id: 'u-superadmin-1',
    name: 'Toshkent SSV Inspeksiyasi',
    subtext: 'Shahar bo\'yicha monitoring'
  },
  {
    role: 'TV_DISPLAY',
    label: 'TV Tablo (Kutish zali)',
    icon: '📺',
    user_id: 'tv-display',
    name: 'Jonli Ekrani',
    subtext: 'Klinika monitori'
  }
];

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [activeRole, setActiveRole] = useState('PATIENT');
  const [activeDoctorId, setActiveDoctorId] = useState('doc-1');
  const [activeClinicId, setActiveClinicId] = useState('c-1');
  const [loading, setLoading] = useState(true);

  // Initialize with default demo patient
  useEffect(() => {
    switchDemoRole('PATIENT');
    socketService.connect();
  }, []);

  const switchDemoRole = async (roleName) => {
    const profile = DEMO_PROFILES.find(p => p.role === roleName);
    if (!profile) return;

    setActiveRole(roleName);

    if (roleName === 'TV_DISPLAY') {
      setCurrentUser({ id: 'tv-display', full_name: 'Kutish Zali Monitori', role: 'TV_DISPLAY' });
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const res = await api.login({ user_id: profile.user_id, role: profile.role });
      if (res.success) {
        localStorage.setItem('medqueue_token', res.token);
        setCurrentUser(res.user);

        if (profile.doctor_id) {
          setActiveDoctorId(profile.doctor_id);
          socketService.joinDoctor(profile.doctor_id);
        }
        if (profile.clinic_id) {
          setActiveClinicId(profile.clinic_id);
          socketService.joinClinic(profile.clinic_id);
        }
        if (res.user.id) {
          socketService.joinPatient(res.user.id);
        }
      }
    } catch (err) {
      console.error("Auth switch error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      activeRole,
      activeDoctorId,
      activeClinicId,
      setActiveDoctorId,
      setActiveClinicId,
      switchDemoRole,
      loading
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
