import React, { useState, useEffect } from 'react';
import { bookingAPI, reviewAPI } from '../utils/api';
import toast from 'react-hot-toast';
import { Calendar, Clock, MapPin, Star } from 'lucide-react';
import { format } from 'date-fns';

const STATUS_COLORS = {
  PENDING: 'badge-yellow',
  ACCEPTED: 'badge-blue',
  IN_PROGRESS: 'badge-blue',
  COMPLETED: 'badge-green',
  CANCELLED: 'badge-gray',
  REJECTED: 'badge-red',
};

const ReviewModal = ({ booking, onClose, onSuccess }) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await reviewAPI.create({ bookingId: booking.id, rating, comment });
      toast.success('Review submitted!');
      onSuccess();
    } catch {
      toast.error('Failed to submit review');
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="card" style={{ width: '100%', maxWidth: 400, padding: 24 }}>
        <h3 style={{ marginBottom: 4 }}>Rate Your Experience</h3>
        <p className="text-muted text-sm mb-4">with {booking.provider?.user?.name}</p>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label className="form-label mb-2" style={{ display: 'block' }}>Rating</label>
            <div style={{ display: 'flex', gap: 8 }}>
              {[1,2,3,4,5].map(s => (
                <button key={s} type="button" onClick={() => setRating(s)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
                  <Star size={28} color="#F59E0B" fill={s <= rating ? "#F59E0B" : 'none'} />
                </button>
              ))}
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Comment</label>
            <textarea className="input-field" rows={3} placeholder="Share your experience..."
              value={comment} onChange={e => setComment(e.target.value)} style={{ resize: 'vertical' }} />
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button type="button" onClick={onClose} className="btn btn-ghost" style={{ flex: 1, justifyContent: 'center' }}>Cancel</button>
            <button type="submit" className="btn btn-primary" style={{ flex: 2, justifyContent: 'center' }}>Submit Review</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const BookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewBooking, setReviewBooking] = useState(null);

  const fetchBookings = () => {
    bookingAPI.getMy().then(r => setBookings(r.data)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { fetchBookings(); }, []);

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      await bookingAPI.cancel(id);
      toast.success('Booking cancelled');
      fetchBookings();
    } catch { toast.error('Failed to cancel'); }
  };

  if (loading) return <div className="page-container text-center" style={{ padding: 60 }}>Loading...</div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">My Bookings</h1>
        <p className="page-subtitle">Track your service requests</p>
      </div>

      {bookings.length === 0 ? (
        <div className="text-center card" style={{ padding: 60 }}>
          <p style={{ fontSize: 48, marginBottom: 12 }}>📅</p>
          <h3>No bookings yet</h3>
          <p className="text-muted mt-2">Book a service to get started</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {bookings.map(booking => (
            <div key={booking.id} className="card">
              <div style={{ padding: '20px 24px' }}>
                <div className="flex-between" style={{ marginBottom: 14 }}>
                  <div>
                    <h3 style={{ fontSize: 16, marginBottom: 4 }}>{booking.category} Service</h3>
                    <p className="text-sm text-muted">with {booking.provider?.user?.name}</p>
                  </div>
                  <span className={`badge ${STATUS_COLORS[booking.status] || 'badge-gray'}`}>
                    {booking.status}
                  </span>
                </div>

                <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', marginBottom: 14 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--brand-warm-gray)' }}>
                    <Calendar size={14} />
                    {booking.scheduledDate ? format(new Date(booking.scheduledDate), 'MMM dd, yyyy') : '—'}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--brand-warm-gray)' }}>
                    <Clock size={14} /> {booking.scheduledTime}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--brand-warm-gray)' }}>
                    <MapPin size={14} /> {booking.address}
                  </span>
                </div>

                {booking.description && (
                  <p style={{ fontSize: 13, color: 'var(--brand-warm-gray)', marginBottom: 14 }}>{booking.description}</p>
                )}

                <div className="flex-between">
                  {booking.totalAmount && (
                    <span style={{ fontWeight: 600, color: 'var(--brand-orange)' }}>₹{booking.totalAmount}</span>
                  )}
                  <div style={{ display: 'flex', gap: 8 }}>
                    {booking.status === 'PENDING' && (
                      <button className="btn btn-danger btn-sm" onClick={() => handleCancel(booking.id)}>Cancel</button>
                    )}
                    {booking.status === 'COMPLETED' && (
                      <button className="btn btn-outline btn-sm" onClick={() => setReviewBooking(booking)}>
                        <Star size={14} /> Review
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {reviewBooking && (
        <ReviewModal
          booking={reviewBooking}
          onClose={() => setReviewBooking(null)}
          onSuccess={() => { setReviewBooking(null); fetchBookings(); }}
        />
      )}
    </div>
  );
};

export default BookingsPage;
