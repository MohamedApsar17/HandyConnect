import React, { useState, useEffect } from 'react';
import { bookingAPI, providerAPI } from '../utils/api';
import toast from 'react-hot-toast';
import { DollarSign, CheckCircle, Clock, TrendingUp, Star, ToggleLeft, ToggleRight } from 'lucide-react';

const STATUS_COLORS = {
  PENDING: 'badge-yellow', ACCEPTED: 'badge-blue', IN_PROGRESS: 'badge-blue',
  COMPLETED: 'badge-green', CANCELLED: 'badge-gray', REJECTED: 'badge-red',
};

const ProviderDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchData = () => {
    Promise.all([
      bookingAPI.getProviderBookings(),
      providerAPI.getMe()
    ]).then(([b, p]) => {
      setBookings(b.data);
      setProfile(p.data);
    }).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { fetchData(); }, []);

  const handleStatusUpdate = async (bookingId, status) => {
    try {
      await bookingAPI.updateStatus(bookingId, status);
      toast.success(`Booking ${status.toLowerCase()}`);
      fetchData();
    } catch { toast.error('Failed to update'); }
  };

  const toggleAvailability = async () => {
    try {
      await providerAPI.update({ isAvailable: !profile.isAvailable });
      toast.success(`You are now ${!profile.isAvailable ? 'available' : 'unavailable'}`);
      fetchData();
    } catch { toast.error('Failed to update'); }
  };

  if (loading) return <div className="page-container text-center" style={{ padding: 60 }}>Loading...</div>;

  const stats = {
    total: bookings.length,
    pending: bookings.filter(b => b.status === 'PENDING').length,
    completed: bookings.filter(b => b.status === 'COMPLETED').length,
    earnings: bookings.filter(b => b.status === 'COMPLETED').reduce((sum, b) => sum + (b.totalAmount || 0), 0),
  };

  return (
    <div className="page-container">
      <div className="flex-between page-header">
        <div>
          <h1 className="page-title">Provider Dashboard</h1>
          <p className="page-subtitle">Manage your bookings & profile</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 14, color: 'var(--brand-warm-gray)' }}>
            {profile?.isAvailable ? 'Available' : 'Unavailable'}
          </span>
          <button onClick={toggleAvailability} className="btn btn-ghost" style={{ padding: '6px 10px' }}>
            {profile?.isAvailable
              ? <ToggleRight size={28} color="#16A34A" />
              : <ToggleLeft size={28} color="#9CA3AF" />}
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid-4 mb-4">
        {[
          { label: 'Total Bookings', value: stats.total, icon: CheckCircle, color: '#DBEAFE', iconColor: '#2563EB' },
          { label: 'Pending', value: stats.pending, icon: Clock, color: '#FEF3C7', iconColor: '#D97706' },
          { label: 'Completed', value: stats.completed, icon: TrendingUp, color: '#DCFCE7', iconColor: '#16A34A' },
          { label: 'Total Earnings', value: `₹${stats.earnings.toFixed(0)}`, icon: DollarSign, color: '#FEE8DE', iconColor: '#C43E10' },
        ].map(({ label, value, icon: Icon, color, iconColor }) => (
          <div key={label} className="card" style={{ padding: '20px 22px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ fontSize: 12, color: 'var(--brand-warm-gray)', marginBottom: 6 }}>{label}</p>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 700 }}>{value}</p>
              </div>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={20} color={iconColor} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Profile Summary */}
      {profile && (
        <div className="card mb-4" style={{ padding: '20px 24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h3 style={{ fontSize: 16, marginBottom: 4 }}>Your Profile</h3>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <span className="badge badge-orange">{profile.category}</span>
                {profile.verified && <span className="badge badge-green">✓ Verified</span>}
                <span style={{ fontSize: 13, display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Star size={13} color="#F59E0B" fill="#F59E0B" />
                  {profile.avgRating?.toFixed(1)} ({profile.totalReviews} reviews)
                </span>
              </div>
            </div>
            <div>
              <p className="text-sm text-muted">{profile.description}</p>
            </div>
          </div>
        </div>
      )}

      {/* Bookings */}
      <h2 style={{ fontSize: 20, marginBottom: 16 }}>Service Requests</h2>
      {bookings.length === 0 ? (
        <div className="card text-center" style={{ padding: 40 }}>
          <p style={{ fontSize: 36, marginBottom: 8 }}>📋</p>
          <h3>No bookings yet</h3>
          <p className="text-muted text-sm mt-2">Booking requests will appear here</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {bookings.map(booking => (
            <div key={booking.id} className="card">
              <div style={{ padding: '18px 22px' }}>
                <div className="flex-between mb-3">
                  <div>
                    <h3 style={{ fontSize: 15, marginBottom: 4 }}>{booking.category} – {booking.user?.name}</h3>
                    <p className="text-sm text-muted">{booking.scheduledDate} at {booking.scheduledTime}</p>
                    <p className="text-sm text-muted">📍 {booking.address}</p>
                  </div>
                  <span className={`badge ${STATUS_COLORS[booking.status]}`}>{booking.status}</span>
                </div>

                {booking.description && (
                  <p style={{ fontSize: 13, color: 'var(--brand-warm-gray)', marginBottom: 14 }}>{booking.description}</p>
                )}

                {booking.totalAmount && (
                  <p style={{ fontWeight: 600, color: 'var(--brand-orange)', marginBottom: 14 }}>₹{booking.totalAmount}</p>
                )}

                {booking.status === 'PENDING' && (
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button className="btn btn-primary btn-sm" onClick={() => handleStatusUpdate(booking.id, 'ACCEPTED')}>
                      ✓ Accept
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleStatusUpdate(booking.id, 'REJECTED')}>
                      ✗ Reject
                    </button>
                  </div>
                )}
                {booking.status === 'ACCEPTED' && (
                  <button className="btn btn-primary btn-sm" onClick={() => handleStatusUpdate(booking.id, 'IN_PROGRESS')}>
                    Start Work
                  </button>
                )}
                {booking.status === 'IN_PROGRESS' && (
                  <button className="btn btn-primary btn-sm" onClick={() => handleStatusUpdate(booking.id, 'COMPLETED')}>
                    Mark Complete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProviderDashboard;
