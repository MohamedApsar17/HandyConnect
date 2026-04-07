import React, { useState, useEffect } from 'react';
import { adminAPI } from '../utils/api';
import toast from 'react-hot-toast';
import { Users, Briefcase, ShoppingBag, AlertCircle, BarChart3, Shield } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      adminAPI.getStats(),
      adminAPI.getUsers(),
      adminAPI.getBookings()
    ]).then(([s, u, b]) => {
      setStats(s.data);
      setUsers(u.data);
      setBookings(b.data.slice(0, 20));
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleDeactivate = async (id) => {
    if (!window.confirm('Deactivate this user?')) return;
    try {
      await adminAPI.deactivateUser(id);
      toast.success('User deactivated');
      const { data } = await adminAPI.getUsers();
      setUsers(data);
    } catch { toast.error('Failed'); }
  };

  const tabs = [
    { key: 'overview', label: 'Overview', icon: BarChart3 },
    { key: 'users', label: 'Users', icon: Users },
    { key: 'bookings', label: 'Bookings', icon: Briefcase },
  ];

  if (loading) return <div className="page-container text-center" style={{ padding: 60 }}>Loading admin panel...</div>;

  return (
    <div className="page-container">
      <div className="flex-between page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--brand-orange)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Shield size={22} color="white" />
          </div>
          <div>
            <h1 className="page-title" style={{ marginBottom: 0 }}>Admin Panel</h1>
            <p className="page-subtitle">HandyConnect Management</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 28, border: '1px solid var(--brand-border)', borderRadius: 12, padding: 4, width: 'fit-content', background: 'white' }}>
        {tabs.map(({ key, label, icon: Icon }) => (
          <button key={key} onClick={() => setActiveTab(key)} style={{
            padding: '8px 20px', borderRadius: 8, border: 'none',
            background: activeTab === key ? 'var(--brand-orange)' : 'transparent',
            color: activeTab === key ? 'white' : 'var(--brand-warm-gray)',
            fontWeight: 500, fontSize: 14, cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 6
          }}>
            <Icon size={15} /> {label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && stats && (
        <>
          <div className="grid-4 mb-4">
            {[
              { label: 'Total Users', value: stats.totalUsers, icon: Users, color: '#DBEAFE', iconColor: '#2563EB' },
              { label: 'Providers', value: stats.totalProviders, icon: Briefcase, color: '#FEE8DE', iconColor: '#C43E10' },
              { label: 'Bookings', value: stats.totalBookings, icon: BarChart3, color: '#DCFCE7', iconColor: '#16A34A' },
              { label: 'Open Emergencies', value: stats.openEmergencies, icon: AlertCircle, color: '#FEE2E2', iconColor: '#DC2626' },
            ].map(({ label, value, icon: Icon, color, iconColor }) => (
              <div key={label} className="card" style={{ padding: '22px 24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <p style={{ fontSize: 12, color: 'var(--brand-warm-gray)', marginBottom: 6 }}>{label}</p>
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 700 }}>{value}</p>
                  </div>
                  <div style={{ width: 48, height: 48, borderRadius: 14, background: color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={22} color={iconColor} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="card">
            <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--brand-border)' }}>
              <h3>Recent Bookings</h3>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: '#F8F5F2' }}>
                    {['ID', 'Customer', 'Provider', 'Category', 'Date', 'Status', 'Amount'].map(h => (
                      <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 12, color: 'var(--brand-warm-gray)', fontWeight: 600 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookings.map(b => (
                    <tr key={b.id} style={{ borderBottom: '1px solid var(--brand-border)' }}>
                      <td style={{ padding: '12px 16px', fontSize: 13 }}>#{b.id}</td>
                      <td style={{ padding: '12px 16px', fontSize: 13 }}>{b.user?.name}</td>
                      <td style={{ padding: '12px 16px', fontSize: 13 }}>{b.provider?.user?.name}</td>
                      <td style={{ padding: '12px 16px', fontSize: 13 }}>{b.category}</td>
                      <td style={{ padding: '12px 16px', fontSize: 13 }}>{b.scheduledDate}</td>
                      <td style={{ padding: '12px 16px' }}>
                        <span className={`badge ${
                          b.status === 'COMPLETED' ? 'badge-green' :
                          b.status === 'PENDING' ? 'badge-yellow' :
                          b.status === 'CANCELLED' || b.status === 'REJECTED' ? 'badge-red' : 'badge-blue'
                        }`} style={{ fontSize: 11 }}>{b.status}</span>
                      </td>
                      <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: 600 }}>
                        {b.totalAmount ? `₹${b.totalAmount}` : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {activeTab === 'users' && (
        <div className="card">
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--brand-border)' }}>
            <h3>All Users ({users.length})</h3>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#F8F5F2' }}>
                  {['ID', 'Name', 'Email', 'Phone', 'Role', 'Status', 'Actions'].map(h => (
                    <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 12, color: 'var(--brand-warm-gray)', fontWeight: 600 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id} style={{ borderBottom: '1px solid var(--brand-border)' }}>
                    <td style={{ padding: '12px 16px', fontSize: 13 }}>#{u.id}</td>
                    <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: 500 }}>{u.name}</td>
                    <td style={{ padding: '12px 16px', fontSize: 13 }}>{u.email}</td>
                    <td style={{ padding: '12px 16px', fontSize: 13 }}>{u.phone || '—'}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <span className={`badge ${u.role === 'ADMIN' ? 'badge-red' : u.role === 'PROVIDER' ? 'badge-orange' : 'badge-blue'}`} style={{ fontSize: 11 }}>
                        {u.role}
                      </span>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <span className={`badge ${u.isActive ? 'badge-green' : 'badge-gray'}`} style={{ fontSize: 11 }}>
                        {u.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      {u.isActive && u.role !== 'ADMIN' && (
                        <button className="btn btn-danger btn-sm" onClick={() => handleDeactivate(u.id)}>Deactivate</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
