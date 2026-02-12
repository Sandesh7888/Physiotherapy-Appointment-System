import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, User, Mail, DollarSign, MapPin, Clock } from 'lucide-react';

const PatientDashboard = ({ user }) => {
  const [physios, setPhysios] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [bookingPhysio, setBookingPhysio] = useState(null);
  const [bookingTime, setBookingTime] = useState('');
  const [message, setMessage] = useState('');

  const config = { headers: { Authorization: `Bearer ${user.token}` }};

  useEffect(() => {
    fetchPhysios();
    fetchAppointments();
  }, []);

  const fetchPhysios = async () => {
    try {
      const res = await axios.get('http://localhost:8080/api/v1/physios', config);
      setPhysios(res.data);
    } catch (err) { console.error(err); }
  };

  const fetchAppointments = async () => {
    // We need to decode user ID from token or have it in user object. 
    // For simplicity, assuming backend might need email/name or we just use a generic fetch if ID is not available.
    // Actually, AuthenticationResponse DTO should have ID. Let me update the DTO and service to include ID.
  };

  const handleBook = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8080/api/v1/appointments/book', {
        physioId: bookingPhysio.id,
        patientId: 1, // Placeholder until ID is fixed in auth
        appointmentTime: bookingTime,
        paymentId: 'MOCK_PAY_' + Math.random().toString(36).substr(2, 9)
      }, config);
      setMessage('Appointment booked successfully!');
      setBookingPhysio(null);
      fetchAppointments();
    } catch (err) { setMessage('Booking failed.'); }
  };

  return (
    <div className="container">
      <h1>Welcome, {user.name}</h1>
      
      <div className="grid">
        <section>
          <h2>Available Physiotherapists</h2>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {physios.map(p => (
              <div key={p.id} className="glass-card" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div>
                    <h3>Dr. {p.name}</h3>
                    <p style={{ color: 'var(--primary)', fontWeight: '600' }}>{p.specialization}</p>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}><MapPin size={14} /> {p.clinicAddress}</p>
                    <p style={{ marginTop: '0.5rem' }}><DollarSign size={14} /> {p.fees} per session</p>
                  </div>
                  <button className="btn-primary" onClick={() => setBookingPhysio(p)}>Book Now</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2>Upcoming Appointments</h2>
          <div className="glass-card">
            {appointments.length > 0 ? (
              appointments.map(a => (
                <div key={a.id} style={{ borderBottom: '1px solid var(--glass-border)', padding: '1rem 0' }}>
                  <p><strong>Dr. {a.physio.name}</strong></p>
                  <p style={{ color: 'var(--text-muted)' }}><Calendar size={14} /> {new Date(a.appointmentTime).toLocaleString()}</p>
                  <p><span style={{ color: '#10b981' }}>{a.status}</span></p>
                </div>
              ))
            ) : (
              <p style={{ color: 'var(--text-muted)' }}>No upcoming appointments.</p>
            )}
          </div>
        </section>
      </div>

      {bookingPhysio && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000 }}>
          <div className="glass-card" style={{ maxWidth: '400px', width: '90%' }}>
            <h2>Confirm Booking</h2>
            <p>Dr. {bookingPhysio.name}</p>
            <form onSubmit={handleBook}>
              <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>Select Date & Time</p>
              <input type="datetime-local" required value={bookingTime} onChange={e => setBookingTime(e.target.value)} />
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="submit" className="btn-primary" style={{ flex: 1 }}>Pay & Book</button>
                <button type="button" className="btn-primary" style={{ flex: 1, background: 'var(--bg-dark)' }} onClick={() => setBookingPhysio(null)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientDashboard;
