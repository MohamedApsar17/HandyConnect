import React, { useState, useEffect } from 'react';
import { userAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { User, Mail, Phone, MapPin, Edit2, Save } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProfilePage = () => {
  const { user: authUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    userAPI.getMe().then(r => {
      setProfile(r.data);
      setForm({ name: r.data.name, phone: r.data.phone || '', address: r.data.address || '' });
    }).finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    try {
      const { data } = await userAPI.updateMe(form);
      setProfile(data);
      setEditing(false);
      toast.success('Profile updated!');
    } catch { toast.error('Update failed'); }
  };

  if (loading) return <div className="page-container text-center" style={{ padding: 60 }}>Loading...</div>;

  return (
    <div className="page-container" style={{ maxWidth: 700 }}>
      <div className="page-header">
        <h1 className="page-title">My Profile</h1>
      </div>

      <div className="card" style={{ padding: '28px 32px' }}>
        {/* Avatar */}
        <div style={{ display: 'flex', gap: 20, marginBottom: 28, alignItems: 'center' }}>
          <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--brand-orange)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 700, flexShrink: 0 }}>
            {profile?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <h2 style={{ fontSize: 22 }}>{profile?.name}</h2>
            <span className={`badge ${profile?.role === 'ADMIN' ? 'badge-red' : profile?.role === 'PROVIDER' ? 'badge-orange' : 'badge-blue'}`}>
              {profile?.role}
            </span>
          </div>
          <button className="btn btn-outline btn-sm" onClick={() => editing ? handleSave() : setEditing(true)} style={{ marginLeft: 'auto' }}>
            {editing ? <><Save size={14} /> Save</> : <><Edit2 size={14} /> Edit</>}
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {[
            { icon: User, label: 'Full Name', key: 'name', type: 'text' },
            { icon: Mail, label: 'Email', key: 'email', type: 'email', readOnly: true },
            { icon: Phone, label: 'Phone', key: 'phone', type: 'tel' },
            { icon: MapPin, label: 'Address', key: 'address', type: 'text' },
          ].map(({ icon: Icon, label, key, type, readOnly }) => (
            <div key={key} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: '#F8F5F2', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 4 }}>
                <Icon size={16} color="var(--brand-warm-gray)" />
              </div>
              <div style={{ flex: 1 }}>
                <label className="form-label">{label}</label>
                {editing && !readOnly ? (
                  <input className="input-field" type={type} value={form[key] || ''}
                    onChange={e => setForm({ ...form, [key]: e.target.value })} style={{ marginTop: 4 }} />
                ) : (
                  <p style={{ marginTop: 4, color: profile?.[key] ? 'var(--brand-charcoal)' : 'var(--brand-warm-gray)', fontSize: 15 }}>
                    {profile?.[key] || '—'}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {editing && (
          <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
            <button onClick={() => setEditing(false)} className="btn btn-ghost" style={{ flex: 1, justifyContent: 'center' }}>Cancel</button>
            <button onClick={handleSave} className="btn btn-primary" style={{ flex: 2, justifyContent: 'center' }}>Save Changes</button>
          </div>
        )}

        {/* Quick Links */}
        <div style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid var(--brand-border)', display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Link to="/bookings" className="btn btn-outline btn-sm">My Bookings</Link>
          {profile?.role === 'PROVIDER' && <Link to="/provider-dashboard" className="btn btn-outline btn-sm">Provider Dashboard</Link>}
          {profile?.role === 'ADMIN' && <Link to="/admin" className="btn btn-danger btn-sm">Admin Panel</Link>}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
