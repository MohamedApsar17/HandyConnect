import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Home, Briefcase, ShoppingBag, AlertCircle, MessageCircle, User, LogOut, Menu, X, Zap } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { to: '/', icon: <Home size={16} />, label: 'Home' },
    { to: '/services', icon: <Briefcase size={16} />, label: 'Services' },
    { to: '/marketplace', icon: <ShoppingBag size={16} />, label: 'Marketplace' },
    { to: '/emergency', icon: <AlertCircle size={16} />, label: 'Emergency' },
    { to: '/chat', icon: <MessageCircle size={16} />, label: 'Chat' },
  ];

  if (user?.role === 'ADMIN') {
    navLinks.push({ to: '/admin', label: 'Admin', icon: <Zap size={16} /> });
  }
  if (user?.role === 'PROVIDER') {
    navLinks.push({ to: '/provider-dashboard', label: 'Dashboard', icon: <Zap size={16} /> });
  }

  const isActive = (path) => location.pathname === path;

  return (
    <nav style={{
      background: 'white', borderBottom: '1px solid var(--brand-border)',
      position: 'sticky', top: 0, zIndex: 100,
      boxShadow: '0 1px 8px rgba(28,25,23,0.06)'
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 20px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'var(--brand-orange)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <Zap size={20} color="white" fill="white" />
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20, color: 'var(--brand-charcoal)' }}>
            Handy<span style={{ color: 'var(--brand-orange)' }}>Connect</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {navLinks.map(link => (
            <Link key={link.to} to={link.to} style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '6px 12px', borderRadius: 8,
              fontSize: 14, fontWeight: 500,
              color: isActive(link.to) ? 'var(--brand-orange)' : 'var(--brand-warm-gray)',
              background: isActive(link.to) ? '#FEE8DE' : 'transparent',
              transition: 'var(--transition)'
            }}>
              {link.icon} {link.label}
            </Link>
          ))}
        </div>

        {/* User Menu */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {user ? (
            <>
              <Link to="/profile" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px', borderRadius: 8, color: 'var(--brand-charcoal)', fontSize: 14 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: 'var(--brand-orange)', color: 'white',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, fontWeight: 700
                }}>
                  {user.name?.[0]?.toUpperCase()}
                </div>
                <span className="hide-mobile">{user.name?.split(' ')[0]}</span>
              </Link>
              <button onClick={handleLogout} className="btn btn-ghost btn-sm" title="Logout">
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Sign Up</Link>
            </>
          )}
          <button className="btn btn-ghost btn-sm" onClick={() => setMenuOpen(!menuOpen)}
            style={{ display: 'none' }} id="mobile-menu-btn">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{ padding: '12px 20px', borderTop: '1px solid var(--brand-border)', background: 'white' }}>
          {navLinks.map(link => (
            <Link key={link.to} to={link.to} onClick={() => setMenuOpen(false)} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '10px 0', fontSize: 15, fontWeight: 500,
              color: isActive(link.to) ? 'var(--brand-orange)' : 'var(--brand-charcoal)',
              borderBottom: '1px solid var(--brand-border)'
            }}>
              {link.icon} {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
