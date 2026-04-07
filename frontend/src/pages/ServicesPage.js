import React, { useState, useEffect } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { providerAPI, bookingAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { Star, MapPin, Clock, Zap, Droplets, Wind, Sparkles, Car, ChefHat, HelpingHand, Filter, CheckCircle } from 'lucide-react';

const CATEGORIES = [
  { key: '', label: 'All', icon: '🔍' },
  { key: 'ELECTRICIAN', label: 'Electrician', icon: '⚡', color: '#FEF3C7', iconColor: '#D97706' },
  { key: 'PLUMBER', label: 'Plumber', icon: '🔧', color: '#DBEAFE', iconColor: '#2563EB' },
  { key: 'IRONING', label: 'Ironing', icon: '👔', color: '#EDE9FE', iconColor: '#7C3AED' },
  { key: 'CLEANING', label: 'Cleaning', icon: '✨', color: '#DCFCE7', iconColor: '#16A34A' },
  { key: 'MECHANIC', label: 'Mechanic', icon: '🚗', color: '#FEE2E2', iconColor: '#DC2626' },
  { key: 'COOKING', label: 'Cooking', icon: '🍳', color: '#FCE7F3', iconColor: '#DB2777' },
  { key: 'HELPMAN', label: 'Help Man', icon: '🤝', color: '#FFF7ED', iconColor: '#EA580C' },
];

const BookingModal = ({ provider, onClose, onSuccess }) => {
  const [form, setForm] = useState({ scheduledDate: '', scheduledTime: '10:00', address: '', description: '' });
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await bookingAPI.create({
        providerId: provider.id,
        category: provider.category,
        ...form,
        totalAmount: provider.hourlyRate
      });
      toast.success('Booking created! Provider will confirm shortly.');
      onSuccess();
    } catch (err) {
      toast.error('Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="card animate-fadeIn" style={{ width: '100%', maxWidth: 480, padding: 28 }}>
        <h3 style={{ fontSize: 20, marginBottom: 4 }}>Book Service</h3>
        <p className="text-muted text-sm mb-4">with {provider.user?.name} · {provider.category}</p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="grid-2" style={{ gap: 14 }}>
            <div className="form-group">
              <label className="form-label">Date *</label>
              <input className="input-field" type="date" min={today} required
                value={form.scheduledDate} onChange={e => setForm({ ...form, scheduledDate: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Time *</label>
              <input className="input-field" type="time" required
                value={form.scheduledTime} onChange={e => setForm({ ...form, scheduledTime: e.target.value })} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Address *</label>
            <input className="input-field" placeholder="Service location" required
              value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea className="input-field" rows={3} placeholder="Describe the work needed..."
              value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
              style={{ resize: 'vertical' }} />
          </div>

          {provider.hourlyRate && (
            <div style={{ background: '#FFF8F2', padding: '12px 16px', borderRadius: 10, border: '1px solid #FEE8DE' }}>
              <div className="flex-between">
                <span className="text-sm text-muted">Estimated Cost</span>
                <span style={{ fontWeight: 700, color: 'var(--brand-orange)', fontSize: 16 }}>₹{provider.hourlyRate}/hr</span>
              </div>
            </div>
          )}

          <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
            <button type="button" onClick={onClose} className="btn btn-ghost" style={{ flex: 1, justifyContent: 'center' }}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading} style={{ flex: 2, justifyContent: 'center' }}>
              {loading ? 'Booking...' : 'Confirm Booking'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const ServicesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [bookingProvider, setBookingProvider] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    const fetch = selectedCategory
      ? providerAPI.getByCategory(selectedCategory)
      : providerAPI.getAvailable();
    fetch.then(r => setProviders(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, [selectedCategory]);

  const handleBook = (provider) => {
    if (!user) { navigate('/login'); return; }
    setBookingProvider(provider);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Find Service Providers</h1>
        <p className="page-subtitle">Book trusted local professionals</p>
      </div>

      {/* Category Filter */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 28 }}>
        {CATEGORIES.map(cat => (
          <button key={cat.key} onClick={() => setSelectedCategory(cat.key)}
            style={{
              padding: '8px 16px', borderRadius: 20, border: '1.5px solid',
              borderColor: selectedCategory === cat.key ? 'var(--brand-orange)' : 'var(--brand-border)',
              background: selectedCategory === cat.key ? 'var(--brand-orange)' : 'white',
              color: selectedCategory === cat.key ? 'white' : 'var(--brand-charcoal)',
              fontSize: 13, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6
            }}>
            {cat.icon} {cat.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid-3">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="card" style={{ padding: 20, height: 200 }}>
              <div className="skeleton" style={{ height: 16, width: '60%', marginBottom: 10 }} />
              <div className="skeleton" style={{ height: 12, width: '40%', marginBottom: 16 }} />
              <div className="skeleton" style={{ height: 60 }} />
              <div className="skeleton" style={{ height: 32, marginTop: 16 }} />
            </div>
          ))}
        </div>
      ) : providers.length === 0 ? (
        <div className="text-center" style={{ padding: 60 }}>
          <p style={{ fontSize: 48, marginBottom: 12 }}>🔍</p>
          <h3 style={{ marginBottom: 8 }}>No providers found</h3>
          <p className="text-muted">Try a different category</p>
        </div>
      ) : (
        <div className="grid-3">
          {providers.map(provider => (
            <ProviderCard key={provider.id} provider={provider} onBook={handleBook} />
          ))}
        </div>
      )}

      {bookingProvider && (
        <BookingModal
          provider={bookingProvider}
          onClose={() => setBookingProvider(null)}
          onSuccess={() => { setBookingProvider(null); navigate('/bookings'); }}
        />
      )}
    </div>
  );
};

const ProviderCard = ({ provider, onBook }) => {
  const cat = CATEGORIES.find(c => c.key === provider.category);
  return (
    <div className="card card-hover animate-fadeIn">
      <div style={{ padding: 20 }}>
        <div style={{ display: 'flex', gap: 12, marginBottom: 14 }}>
          <div style={{ width: 50, height: 50, borderRadius: '50%', background: cat?.color || '#FEE8DE', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>
            {cat?.icon}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontWeight: 600, fontSize: 15 }}>{provider.user?.name}</span>
              {provider.verified && <CheckCircle size={14} color="#16A34A" />}
            </div>
            <span className="badge badge-orange" style={{ fontSize: 11, marginTop: 2 }}>{provider.category}</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 10 }}>
          {[1,2,3,4,5].map(s => (
            <Star key={s} size={13} color="#F59E0B" fill={s <= Math.round(provider.avgRating || 0) ? "#F59E0B" : 'none'} />
          ))}
          <span style={{ fontSize: 13, fontWeight: 600, marginLeft: 2 }}>{provider.avgRating?.toFixed(1) || '—'}</span>
          <span style={{ fontSize: 12, color: 'var(--brand-warm-gray)' }}>({provider.totalReviews})</span>
        </div>

        <p style={{ fontSize: 13, color: 'var(--brand-warm-gray)', lineHeight: 1.5, marginBottom: 14, height: 52, overflow: 'hidden' }}>
          {provider.description || 'Professional service provider.'}
        </p>

        <div style={{ display: 'flex', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 12, color: 'var(--brand-warm-gray)', display: 'flex', alignItems: 'center', gap: 4 }}>
            <Clock size={12} /> {provider.experienceYears}yr exp
          </span>
          <span style={{ fontSize: 12, color: 'var(--brand-warm-gray)', display: 'flex', alignItems: 'center', gap: 4 }}>
            <MapPin size={12} /> {provider.serviceRadiusKm}km range
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontWeight: 700, fontSize: 16, color: 'var(--brand-orange)' }}>
            ₹{provider.hourlyRate}/hr
          </span>
          <div style={{ display: 'flex', gap: 8 }}>
            <Link to={`/services/${provider.id}`} className="btn btn-ghost btn-sm">Details</Link>
            <button className="btn btn-primary btn-sm" onClick={() => onBook(provider)}
              disabled={!provider.isAvailable}>
              {provider.isAvailable ? 'Book' : 'Busy'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
