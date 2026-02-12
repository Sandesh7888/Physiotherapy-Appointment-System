import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState('Verifying...');
  const navigate = useNavigate();
  const email = searchParams.get('email');

  useEffect(() => {
    if (email) {
      axios.get(`http://localhost:8080/api/v1/auth/verify?email=${email}`)
        .then(res => {
          setStatus(res.data);
          setTimeout(() => navigate('/login'), 3000);
        })
        .catch(() => setStatus('Verification failed.'));
    }
  }, [email, navigate]);
  return (
    <div className="container" style={{ textAlign: 'center', paddingTop: '100px' }}>
      <div className="glass-card" style={{ maxWidth: '400px', margin: '0 auto' }}>
        <h2>Email Verification</h2>
        <p style={{ fontSize: '1.2rem', marginTop: '1rem' }}>{status}</p>
        <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Redirecting to login...</p>
      </div>
    </div>
  );
};
export default VerifyEmail;
