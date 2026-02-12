import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const [role, setRole] = useState('PATIENT');
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', contactNumber: '',
    age: '', gender: 'Male',
    qualification: '', specialization: '', clinicAddress: '', fees: ''
  });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:8080/api/v1/auth/register', {
        ...formData,
        role,
        fees: formData.fees ? parseFloat(formData.fees) : null,
        age: formData.age ? parseInt(formData.age) : null
      });
      setMessage(res.data);
      setTimeout(() => navigate('/login'), 3000);
    } catch (err) {
      setMessage('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ maxWidth: '600px', paddingTop: '50px' }}>
      <div className="glass-card">
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Create Account</h2>
        {message && <p style={{ color: 'var(--primary)', textAlign: 'center', marginBottom: '1rem' }}>{message}</p>}
        
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
          <button 
            className="btn-primary" 
            style={{ flex: 1, background: role === 'PATIENT' ? 'var(--primary)' : 'var(--bg-card)' }}
            onClick={() => setRole('PATIENT')}
          >
            Patient
          </button>
          <button 
            className="btn-primary" 
            style={{ flex: 1, background: role === 'PHYSIO' ? 'var(--primary)' : 'var(--bg-card)' }}
            onClick={() => setRole('PHYSIO')}
          >
            Physiotherapist
          </button>
        </div>

        <form onSubmit={handleSubmit} autoComplete="off">
          <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <input placeholder="Full Name" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
           <input
              type="email"
              autoComplete="new-email"
              placeholder="Email"
              required
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
            />
            
            <input
              type="password"
              autoComplete="new-password"
              placeholder="Password"
              required
              value={formData.password}
              onChange={e => setFormData({...formData, password: e.target.value})}
            />
            <input placeholder="Contact Number" required value={formData.contactNumber} onChange={e => setFormData({...formData, contactNumber: e.target.value})} />
          </div>

          {role === 'PATIENT' ? (
            <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
              <input type="number" placeholder="Age" required value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} />
              <select value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})}>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          ) : (
            <div style={{ marginTop: '1rem' }}>
              <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <input placeholder="Qualification" required value={formData.qualification} onChange={e => setFormData({...formData, qualification: e.target.value})} />
                <input placeholder="Specialization" required value={formData.specialization} onChange={e => setFormData({...formData, specialization: e.target.value})} />
              </div>
              <input placeholder="Clinic Address" required value={formData.clinicAddress} onChange={e => setFormData({...formData, clinicAddress: e.target.value})} />
              <input type="number" placeholder="Fees per Appointment" required value={formData.fees} onChange={e => setFormData({...formData, fees: e.target.value})} />
            </div>
          )}

          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '2rem' }} disabled={loading}>
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-muted)' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--primary)', textDecoration: 'none' }}>Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
