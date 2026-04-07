import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { Zap } from 'lucide-react';

const RegisterPage = () => {
  const [form, setForm] = useState({
    name: '', email: '', password: '', phone: '', address: '', role: 'USER'
  });
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = await register(form);
      toast.success('Account created!');
      if (user.role === 'PROVIDER') navigate('/provider-dashboard');
      else navigate('/');
    } catch (err) {
      toast.error(err.response?.data || 'Registration failed');
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, background: 'var(--brand-cream)' }}>
      <div style={{ width: '100%', maxWidth: 460 }}>
        <div className="text-center mb-4">
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--brand-orange)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Zap size={22} color="white" fill="white" />
            </div>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 24, color: 'var(--brand-charcoal)' }}>HandyConnect</span>
          </Link>
        </div>

        <div className="card animate-fadeIn" style={{ padding: '28px 24px' }}>
          <h2 style={{ fontSize: 20, marginBottom: 4 }}>Create Account</h2>
          <p className="text-muted text-sm mb-4">Join your neighborhood network</p>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="grid-2" style={{ gap: 14 }}>
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input className="input-field" placeholder="Your name" required
                  value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input className="input-field" placeholder="9876543210"
                  value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Email *</label>
              <input className="input-field" type="email" placeholder="you@example.com" required
                value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>

            <div className="form-group">
              <label className="form-label">Password *</label>
              <input className="input-field" type="password" placeholder="Min 6 characters" required minLength={6}
                value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
            </div>

            <div className="form-group">
              <label className="form-label">Address</label>
              <input className="input-field" placeholder="Your locality / area"
                value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
            </div>

            <div className="form-group">
              <label className="form-label">I want to join as</label>
              <select className="input-field" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
                <option value="USER">Customer – Book services & buy/sell items</option>
                <option value="PROVIDER">Service Provider – Offer my skills</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}
              style={{ width: '100%', justifyContent: 'center', padding: '12px', fontSize: 15, marginTop: 4 }}>
              {loading ? 'Creating...' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-sm mt-3" style={{ color: 'var(--brand-warm-gray)' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--brand-orange)', fontWeight: 600 }}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
