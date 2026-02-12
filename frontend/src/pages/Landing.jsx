import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Calendar, ShieldCheck, Users } from 'lucide-react';

const Landing = () => {
  return (
    <div className="container" style={{ textAlign: 'center', padding: '100px 20px' }}>
      <h1 style={{ fontSize: '4rem', fontWeight: '800', marginBottom: '1.5rem' }}>
        Your Recovery journey <br /> Starts Here
      </h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '800px', margin: '0 auto 3rem' }}>
        Connect with expert physiotherapists, book your appointments seamlessly, and track your path to wellness all in one place.
      </p>
      
      <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', marginBottom: '5rem' }}>
        <Link to="/register" className="btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.1rem' }}>Get Started</Link>
        <Link to="/login" className="btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.1rem', background: 'var(--bg-card)' }}>Learn More</Link>
      </div>

      <div className="grid">
        <FeatureCard 
          icon={<Users size={32} color="var(--primary)" />}
          title="Expert Therapists"
          desc="Access a curated list of certified physiotherapists with various specializations."
        />
        <FeatureCard 
          icon={<Calendar size={32} color="var(--secondary)" />}
          title="Easy Booking"
          desc="Choose your preferred time slots and book appointments in seconds."
        />
        <FeatureCard 
          icon={<ShieldCheck size={32} color="#10b981" />}
          title="Secure Payments"
          desc="Multiple secure payment options to confirm your bookings instantly."
        />
      </div>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }) => (
  <div className="glass-card" style={{ textAlign: 'left' }}>
    <div style={{ marginBottom: '1.5rem' }}>{icon}</div>
    <h3>{title}</h3>
    <p style={{ color: 'var(--text-muted)' }}>{desc}</p>
  </div>
);

export default Landing;
