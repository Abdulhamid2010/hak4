const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

async function request(endpoint, options = {}) {
  const token = localStorage.getItem('medqueue_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...options.headers
  };

  const config = {
    ...options,
    headers
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Server error (${response.status})`);
  }

  return data;
}

export const api = {
  // Auth
  login: (credentials) => request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
  getDemoUsers: () => request('/auth/users'),
  getMe: () => request('/auth/me'),

  // Clinics & Doctors
  getClinics: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/clinics${query ? `?${query}` : ''}`);
  },
  getClinicById: (id) => request(`/clinics/${id}`),
  getDoctors: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/doctors${query ? `?${query}` : ''}`);
  },

  // Queue & Tickets
  createTicket: (ticketData) => request('/queue/tickets', { method: 'POST', body: JSON.stringify(ticketData) }),
  getTicketById: (id) => request(`/queue/tickets/${id}`),
  getPatientTickets: (patientId) => request(`/queue/patient/${patientId}`),
  getDoctorQueue: (doctorId) => request(`/queue/doctor/${doctorId}`),
  callPatient: (ticketIdOrDoctorId) => request(`/queue/tickets/${ticketIdOrDoctorId}/call`, { method: 'POST' }),
  startConsultation: (ticketId) => request(`/queue/tickets/${ticketId}/start`, { method: 'POST' }),
  completeConsultation: (ticketId, data) => request(`/queue/tickets/${ticketId}/complete`, { method: 'POST', body: JSON.stringify(data) }),
  cancelTicket: (ticketId) => request(`/queue/tickets/${ticketId}/cancel`, { method: 'POST' }),

  // Prescriptions
  getPatientPrescriptions: (patientId) => request(`/prescriptions/patient/${patientId}`),
  verifyPrescription: (code) => request(`/prescriptions/${code}/verify`),
  closePrescription: (code, data = {}) => request(`/prescriptions/${code}/close`, { method: 'POST', body: JSON.stringify(data) }),

  // History
  getPatientHistory: (patientId) => request(`/appointments/patient/${patientId}`),

  // Analytics
  getAnalyticsSummary: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/analytics/summary${query ? `?${query}` : ''}`);
  },
  resetDemoData: () => request('/analytics/reset', { method: 'POST' }),

  // Platform settings (same-origin fullstack)
  getSettings: (admin = false) => request(`/settings${admin ? '?admin=1' : ''}`),
  updateSettings: (data) => request('/settings', { method: 'PUT', body: JSON.stringify(data) }),

  // Family Hub
  getFamily: (userId) => request(`/auth/family/${userId}`),
  addFamilyMember: (userId, data) => request(`/auth/family/${userId}`, { method: 'POST', body: JSON.stringify(data) }),
  deleteFamilyMember: (userId, memberId) => request(`/auth/family/${userId}/${memberId}`, { method: 'DELETE' }),

  // MedCoins
  getMedCoins: (userId) => request(`/auth/medcoins/${userId}`),
  awardMedCoins: (userId, data) => request(`/auth/medcoins/${userId}`, { method: 'POST', body: JSON.stringify(data) }),
};
