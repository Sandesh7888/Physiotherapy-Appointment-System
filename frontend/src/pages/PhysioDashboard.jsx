import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Clock, Calendar, AlertCircle } from 'lucide-react';

const PhysioDashboard = ({ user }) => {
  const [appointments, setAppointments] = useState([]);
  const [schedule, setSchedule] = useState([]);

  const config = { headers: { Authorization: `Bearer ${user.token}` }};

  useEffect(() => {
    fetchAppointments();
    fetchSchedule();
  }, []);

  const fetchAppointments = async () => {
    // API Call to /physio/{id}
  };

  const fetchSchedule = async () => {
    // API Call to /physio/{id}/schedule
  };

  return (
    <div className="container">
      <h1>Physiotherapist Dashboard</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Manage your daily practice and schedule.</p>

      <div className="grid">
        <section>
          <h2>Today's Appointments</h2>
          <div className="glass-card">
            {appointments.length > 0 ? (
              appointments.map(a => (
                <div key={a.id} className="glass" style={{ padding: '1rem', marginBottom: '1rem' }}>
                  <p><strong>Patient: {a.patient.name}</strong></p>
                  <p style={{ color: 'var(--text-muted)' }}><Clock size={14} /> {new Date(a.appointmentTime).toLocaleTimeString()}</p>
                </div>
              ))
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                <AlertCircle size={48} color="var(--text-muted)" style={{ margin: '0 auto 1rem' }} />
                <p style={{ color: 'var(--text-muted)' }}>No appointments scheduled for today.</p>
              </div>
            )}
          </div>
        </section>

        <section>
          <h2>Schedule Management</h2>
          <div className="glass-card">
            <p style={{ marginBottom: '1rem' }}>Your current active slots:</p>
            {/* Simple list of slots and a form to add new ones */}
            <div className="btn-primary" style={{ cursor: 'pointer', width: '100%', textAlign: 'center' }}>+ Add Multi-Slot Schedule</div>
            <div style={{ marginTop: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', borderBottom: '1px solid var(--glass-border)' }}>
                <span>Mon - Fri</span>
                <span>09:00 AM - 05:00 PM</span>
              </div>
            </div>
            <button className="btn-primary" style={{ marginTop: '2rem', width: '100%', background: 'var(--secondary)' }}>Mark Today as Day Off</button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PhysioDashboard;
