import React, { useState, useEffect } from 'react';
import { emergencyAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { AlertCircle, Plus, Clock, CheckCircle, User } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const URGENCY_COLORS = { LOW: 'badge-gray', MEDIUM: 'badge-yellow', HIGH: 'badge-orange', CRITICAL: 'badge-red' };
const STATUS_COLORS = { OPEN: 'badge-orange', RESPONDED: 'badge-blue', FULFILLED: 'badge-green', CANCELLED: 'badge-gray' };

const RequestModal = ({ onClose, onSuccess }) => {
  const { user } = useAuth();
  const [form, setForm] = useState({ itemName: '', description: '', urgencyLevel: 'HIGH', address: user?.address || '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await emergencyAPI.create(form);
      toast.success('Emergency request sent to nearby neighbors!');
      onSuccess();
    } catch { toast.error('Failed to send request'); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="card" style={{ width: '100%', maxWidth: 440, padding: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: '#FEE2E2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <AlertCircle size={20} color="#DC2626" />
          </div>
          <div>
            <h3>Emergency Request</h3>
            <p className="text-xs text-muted">Alert neighbors nearby</p>
          </div>
        </div>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="form-group">
            <label className="form-label">What do you need? *</label>
            <input className="input-field" placeholder="e.g., Baby milk, Medicine, Sugar..." required
              value={form.itemName} onChange={e => setForm({ ...form, itemName: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Urgency Level</label>
            <select className="input-field" value={form.urgencyLevel} onChange={e => setForm({ ...form, urgencyLevel: e.target.value })}>
              <option value="LOW">Low – Can wait a few hours</option>
              <option value="MEDIUM">Medium – Need within an hour</option>
              <option value="HIGH">High – Need urgently</option>
              <option value="CRITICAL">Critical – Emergency!</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Details</label>
            <textarea className="input-field" rows={3} placeholder="Any specific details, brand, quantity..."
              value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} style={{ resize: 'vertical' }} />
          </div>
          <div className="form-group">
            <label className="form-label">Your Address</label>
            <input className="input-field" placeholder="Where to bring it"
              value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button type="button" onClick={onClose} className="btn btn-ghost" style={{ flex: 1, justifyContent: 'center' }}>Cancel</button>
            <button type="submit" className="btn btn-danger" disabled={loading} style={{ flex: 2, justifyContent: 'center' }}>
              {loading ? 'Sending...' : '🚨 Send Request'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const EmergencyPage = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const fetchRequests = () => {
    emergencyAPI.getOpen().then(r => setRequests(r.data)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { fetchRequests(); }, []);

  const handleRespond = async (id) => {
    if (!user) { navigate('/login'); return; }
    try {
      await emergencyAPI.respond(id);
      toast.success('You responded to the request! Please contact the person.');
      fetchRequests();
    } catch { toast.error('Failed to respond'); }
  };

  return (
    <div className="page-container">
      <div className="flex-between page-header">
        <div>
          <h1 className="page-title" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <AlertCircle size={28} color="#DC2626" />
            Emergency Requests
          </h1>
          <p className="page-subtitle">Help neighbors in urgent need</p>
        </div>
        {user && (
          <button className="btn btn-danger" onClick={() => setShowModal(true)}>
            <Plus size={16} /> Request Help
          </button>
        )}
      </div>

      {/* Info Banner */}
      <div style={{ background: '#FEF3C7', border: '1px solid #FDE68A', borderRadius: 12, padding: '14px 18px', marginBottom: 24, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
        <AlertCircle size={18} color="#D97706" style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <p style={{ fontWeight: 600, color: '#92400E', fontSize: 14 }}>Community Emergency Board</p>
          <p style={{ fontSize: 13, color: '#92400E', lineHeight: 1.5 }}>
            Neighbors in urgent need are requesting help. If you can assist, click Respond — it means the world to them.
          </p>
        </div>
      </div>

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[1,2,3].map(i => <div key={i} className="card skeleton" style={{ height: 120 }} />)}
        </div>
      ) : requests.length === 0 ? (
        <div className="text-center card" style={{ padding: 60 }}>
          <CheckCircle size={48} style={{ color: '#16A34A', margin: '0 auto 12px' }} />
          <h3>All Clear!</h3>
          <p className="text-muted mt-2">No active emergency requests right now</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {requests.map(req => (
            <div key={req.id} className="card animate-fadeIn">
              <div style={{ padding: '18px 22px' }}>
                <div className="flex-between mb-3">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 38, height: 38, borderRadius: '50%', background: '#FEE2E2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <AlertCircle size={18} color="#DC2626" />
                    </div>
                    <div>
                      <h3 style={{ fontSize: 16 }}>{req.itemName}</h3>
                      <div style={{ display: 'flex', gap: 6, marginTop: 2 }}>
                        <span className={`badge ${URGENCY_COLORS[req.urgencyLevel]}`} style={{ fontSize: 11 }}>{req.urgencyLevel}</span>
                        <span className={`badge ${STATUS_COLORS[req.status]}`} style={{ fontSize: 11 }}>{req.status}</span>
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: 12, color: 'var(--brand-warm-gray)', display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Clock size={12} />
                      {req.createdAt ? formatDistanceToNow(new Date(req.createdAt), { addSuffix: true }) : ''}
                    </p>
                    <p style={{ fontSize: 12, color: 'var(--brand-warm-gray)', display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
                      <User size={12} /> {req.requester?.name}
                    </p>
                  </div>
                </div>

                {req.description && (
                  <p style={{ fontSize: 13, color: 'var(--brand-warm-gray)', marginBottom: 10 }}>{req.description}</p>
                )}

                {req.address && (
                  <p style={{ fontSize: 12, color: 'var(--brand-warm-gray)' }}>📍 {req.address}</p>
                )}

                {user && user.id !== req.requester?.id && req.status === 'OPEN' && (
                  <div style={{ marginTop: 14, display: 'flex', gap: 8 }}>
                    <button className="btn btn-primary btn-sm" onClick={() => handleRespond(req.id)}>
                      ✋ I Can Help
                    </button>
                  </div>
                )}

                {req.responder && (
                  <div style={{ marginTop: 10, padding: '8px 12px', background: '#F0FDF4', borderRadius: 8, fontSize: 13 }}>
                    <span style={{ color: '#16A34A' }}>✓ {req.responder.name} is responding</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && <RequestModal onClose={() => setShowModal(false)} onSuccess={() => { setShowModal(false); fetchRequests(); }} />}
    </div>
  );
};

export default EmergencyPage;
