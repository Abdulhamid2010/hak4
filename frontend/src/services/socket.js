class SocketService {
  constructor() {
    this.listeners = new Map();
    this.pollInterval = null;
    this.lastCalledId = null;
  }

  connect() {
    if (!this.pollInterval) {
      // Background poll for queue updates
      this.pollInterval = setInterval(() => {
        this.emitLocal('queue:update', { timestamp: new Date().toISOString() });
      }, 4000);
    }
  }

  joinClinic(clinicId) {}
  joinDoctor(doctorId) {}
  joinPatient(patientId) {}

  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event).add(callback);
    return () => this.off(event, callback);
  }

  off(event, callback) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).delete(callback);
    }
  }

  emitLocal(event, data) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).forEach(cb => {
        try {
          cb(data);
        } catch (e) {
          console.error("Socket listener error:", e);
        }
      });
    }
  }

  broadcastPatientCalled(ticket) {
    const data = {
      ticket_number: ticket.ticket_number,
      patient_id: ticket.patient_id,
      patient_name: ticket.patient_name,
      doctor_name: ticket.doctor_name,
      room_number: ticket.room_number,
      timestamp: new Date().toISOString()
    };
    this.emitLocal('patient:called', data);
    window.dispatchEvent(new CustomEvent('medqueue:patient_called', { detail: data }));
    window.dispatchEvent(new CustomEvent('medqueue:update', { detail: { type: 'CALL', ticket } }));
  }

  broadcastQueueUpdate() {
    this.emitLocal('queue:update', { timestamp: new Date().toISOString() });
    window.dispatchEvent(new CustomEvent('medqueue:update', { detail: { type: 'UPDATE' } }));
  }
}

export const socketService = new SocketService();
