import React, { useState, useEffect } from 'react';
import { marketplaceAPI, chatAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Plus, Search, MessageCircle, Tag, Package } from 'lucide-react';

const CONDITION_COLORS = {
  NEW: 'badge-green', LIKE_NEW: 'badge-blue', GOOD: 'badge-orange', FAIR: 'badge-yellow', POOR: 'badge-gray'
};

const PostItemModal = ({ onClose, onSuccess }) => {
  const [form, setForm] = useState({ title: '', description: '', price: '', category: '', conditionType: 'GOOD', imageUrl: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await marketplaceAPI.create(form);
      toast.success('Item posted!');
      onSuccess();
    } catch { toast.error('Failed to post item'); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="card" style={{ width: '100%', maxWidth: 480, padding: 28, maxHeight: '90vh', overflowY: 'auto' }}>
        <h3 style={{ marginBottom: 20 }}>Post Item for Sale</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="form-group">
            <label className="form-label">Title *</label>
            <input className="input-field" placeholder="Item name" required
              value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
          </div>
          <div className="grid-2" style={{ gap: 14 }}>
            <div className="form-group">
              <label className="form-label">Price (₹) *</label>
              <input className="input-field" type="number" placeholder="0" required
                value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <input className="input-field" placeholder="Electronics, Furniture..."
                value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Condition</label>
            <select className="input-field" value={form.conditionType} onChange={e => setForm({ ...form, conditionType: e.target.value })}>
              {['NEW','LIKE_NEW','GOOD','FAIR','POOR'].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea className="input-field" rows={3} placeholder="Describe the item..."
              value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} style={{ resize: 'vertical' }} />
          </div>
          <div className="form-group">
            <label className="form-label">Image URL</label>
            <input className="input-field" placeholder="https://..."
              value={form.imageUrl} onChange={e => setForm({ ...form, imageUrl: e.target.value })} />
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
            <button type="button" onClick={onClose} className="btn btn-ghost" style={{ flex: 1, justifyContent: 'center' }}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading} style={{ flex: 2, justifyContent: 'center' }}>
              {loading ? 'Posting...' : 'Post Item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const MarketplacePage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showPost, setShowPost] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const fetchItems = () => {
    marketplaceAPI.getAll().then(r => setItems(r.data)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { fetchItems(); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) { fetchItems(); return; }
    marketplaceAPI.search(search).then(r => setItems(r.data));
  };

  const handleChat = async (sellerId) => {
    if (!user) { navigate('/login'); return; }
    navigate('/chat', { state: { partnerId: sellerId } });
  };

  return (
    <div className="page-container">
      <div className="flex-between page-header">
        <div>
          <h1 className="page-title">Marketplace</h1>
          <p className="page-subtitle">Buy & sell locally within your community</p>
        </div>
        {user && (
          <button className="btn btn-primary" onClick={() => setShowPost(true)}>
            <Plus size={16} /> Post Item
          </button>
        )}
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} style={{ display: 'flex', gap: 10, marginBottom: 28 }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--brand-warm-gray)' }} />
          <input className="input-field" style={{ paddingLeft: 36 }} placeholder="Search items..."
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <button type="submit" className="btn btn-primary">Search</button>
      </form>

      {loading ? (
        <div className="grid-3">
          {[1,2,3,4,5,6].map(i => <div key={i} className="card skeleton" style={{ height: 280 }} />)}
        </div>
      ) : items.length === 0 ? (
        <div className="text-center card" style={{ padding: 60 }}>
          <Package size={48} style={{ color: 'var(--brand-border)', margin: '0 auto 12px' }} />
          <h3>No items found</h3>
          <p className="text-muted mt-2">Be the first to post something!</p>
        </div>
      ) : (
        <div className="grid-3">
          {items.map(item => (
            <div key={item.id} className="card card-hover animate-fadeIn">
              {item.imageUrl ? (
                <div style={{ height: 160, overflow: 'hidden', background: '#F3F4F6' }}>
                  <img src={item.imageUrl} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={e => e.target.style.display = 'none'} />
                </div>
              ) : (
                <div style={{ height: 120, background: '#F8F5F2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Package size={36} style={{ color: 'var(--brand-border)' }} />
                </div>
              )}

              <div style={{ padding: '16px 18px' }}>
                <div className="flex-between mb-2">
                  <h3 style={{ fontSize: 15, fontWeight: 600 }}>{item.title}</h3>
                  <span className={`badge ${CONDITION_COLORS[item.conditionType] || 'badge-gray'}`} style={{ fontSize: 11 }}>
                    {item.conditionType?.replace('_', ' ')}
                  </span>
                </div>

                {item.category && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--brand-warm-gray)', marginBottom: 8 }}>
                    <Tag size={11} /> {item.category}
                  </span>
                )}

                {item.description && (
                  <p style={{ fontSize: 13, color: 'var(--brand-warm-gray)', marginBottom: 12, lineHeight: 1.4, overflow: 'hidden', maxHeight: 40 }}>
                    {item.description}
                  </p>
                )}

                <div className="flex-between mt-2">
                  <span style={{ fontWeight: 700, fontSize: 16, color: 'var(--brand-orange)' }}>₹{item.price}</span>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span style={{ fontSize: 12, color: 'var(--brand-warm-gray)' }}>by {item.seller?.name?.split(' ')[0]}</span>
                    {user && user.id !== item.seller?.id && (
                      <button className="btn btn-outline btn-sm" onClick={() => handleChat(item.seller?.id)}>
                        <MessageCircle size={13} /> Chat
                      </button>
                    )}
                    {user?.id === item.seller?.id && !item.isSold && (
                      <button className="btn btn-ghost btn-sm" onClick={() => marketplaceAPI.markSold(item.id).then(fetchItems)}>
                        Mark Sold
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showPost && <PostItemModal onClose={() => setShowPost(false)} onSuccess={() => { setShowPost(false); fetchItems(); }} />}
    </div>
  );
};

export default MarketplacePage;
