import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { providerAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { Zap, Star, MapPin, ChevronRight, Shield, Clock, Award, Wrench, Droplets, Wind, Sparkles, Car, ChefHat, HelpingHand, AlertCircle, ShoppingBag } from 'lucide-react';

const CATEGORIES = [
  { key: 'ELECTRICIAN', label: 'Electrician', icon: Zap, color: '#FEF3C7', iconColor: '#D97706' },
  { key: 'PLUMBER', label: 'Plumber', icon: Droplets, color: '#DBEAFE', iconColor: '#2563EB' },
  { key: 'IRONING', label: 'Ironing', icon: Wind, color: '#EDE9FE', iconColor: '#7C3AED' },
  { key: 'CLEANING', label: 'Cleaning', icon: Sparkles, color: '#DCFCE7', iconColor: '#16A34A' },
  { key: 'MECHANIC', label: 'Mechanic', icon: Car, color: '#FEE2E2', iconColor: '#DC2626' },
  { key: 'COOKING', label: 'Cooking', icon: ChefHat, color: '#FCE7F3', iconColor: '#DB2777' },
  { key: 'HELPMAN', label: 'Help Man', icon: HelpingHand, color: '#FFF7ED', iconColor: '#EA580C' },
];

const HomePage = () => {
  const { user } = useAuth();
  const [providers, setProviders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    providerAPI.getAvailable().then(r => setProviders(r.data.slice(0, 3))).catch(() => {});
  }, []);

  return (
    <div>
      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, var(--brand-charcoal) 0%, var(--brand-stone) 100%)',
        padding: '80px 20px', position: 'relative', overflow: 'hidden'
      }}>
        {/* Decorative circles */}
        <div style={{ position: 'absolute', top: -80, right: -80, width: 300, height: 300, borderRadius: '50%', background: 'rgba(240,90,40,0.12)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -40, left: '20%', width: 200, height: 200, borderRadius: '50%', background: 'rgba(240,90,40,0.08)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
          <div style={{ maxWidth: 620 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(240,90,40,0.2)', padding: '6px 14px', borderRadius: 20, marginBottom: 20 }}>
              <Zap size={14} color="#FF7A4D" fill="#FF7A4D" />
              <span style={{ fontSize: 13, color: '#FF7A4D', fontWeight: 500 }}>AI-Powered Community Services</span>
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 5vw, 54px)', fontWeight: 700, color: 'white', lineHeight: 1.15, marginBottom: 18 }}>
              Your Neighborhood,<br />
              <span style={{ color: 'var(--brand-orange)' }}>Always Ready</span> to Help
            </h1>
            <p style={{ color: '#A8A4A0', fontSize: 16, lineHeight: 1.7, marginBottom: 32, maxWidth: 500 }}>
              Book trusted local service providers, buy/sell items nearby, and get emergency help within your community — all in one platform.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {user ? (
                <Link to="/services" className="btn btn-primary btn-lg">Explore Services <ChevronRight size={18} /></Link>
              ) : (
                <>
                  <Link to="/register" className="btn btn-primary btn-lg">Get Started <ChevronRight size={18} /></Link>
                  <Link to="/login" style={{ padding: '14px 28px', borderRadius: 12, border: '1.5px solid rgba(255,255,255,0.2)', color: 'white', fontSize: 16, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    Sign In
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', gap: 32, marginTop: 48, flexWrap: 'wrap' }}>
            {[['500+', 'Service Providers'], ['10k+', 'Happy Customers'], ['4.8★', 'Avg Rating']].map(([val, label]) => (
              <div key={label}>
                <div style={{ fontSize: 28, fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--brand-orange)' }}>{val}</div>
                <div style={{ fontSize: 13, color: '#A8A4A0' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section style={{ padding: '60px 20px', maxWidth: 1100, margin: '0 auto' }}>
        <div className="flex-between mb-4">
          <div>
            <h2 style={{ fontSize: 28 }}>Browse Services</h2>
            <p className="text-muted">Find skilled professionals near you</p>
          </div>
          <Link to="/services" style={{ color: 'var(--brand-orange)', display: 'flex', alignItems: 'center', gap: 4, fontSize: 14, fontWeight: 500 }}>
            View all <ChevronRight size={16} />
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: 16 }}>
          {CATEGORIES.map(({ key, label, icon: Icon, color, iconColor }) => (
            <Link key={key} to={`/services?category=${key}`} style={{ textDecoration: 'none' }}>
              <div className="card card-hover" style={{ padding: '20px 16px', textAlign: 'center', cursor: 'pointer' }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                  <Icon size={24} color={iconColor} />
                </div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--brand-charcoal)' }}>{label}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Top Providers */}
      {providers.length > 0 && (
        <section style={{ padding: '0 20px 60px', maxWidth: 1100, margin: '0 auto' }}>
          <div className="flex-between mb-4">
            <div>
              <h2 style={{ fontSize: 28 }}>Top Rated Providers</h2>
              <p className="text-muted">Verified & trusted professionals</p>
            </div>
          </div>
          <div className="grid-3">
            {providers.map(provider => (
              <ProviderCard key={provider.id} provider={provider} />
            ))}
          </div>
        </section>
      )}

      {/* Features */}
      <section style={{ background: 'var(--brand-charcoal)', padding: '60px 20px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', color: 'white', fontSize: 28, marginBottom: 40 }}>Why HandyConnect?</h2>
          <div className="grid-3">
            {[
              { icon: Shield, title: 'Verified Providers', desc: 'All service providers are background-verified and rated by real users', color: '#DCFCE7', iconColor: '#16A34A' },
              { icon: Clock, title: 'Same-Day Booking', desc: 'Book services for today or schedule in advance at your convenience', color: '#DBEAFE', iconColor: '#2563EB' },
              { icon: AlertCircle, title: 'Emergency Support', desc: 'Get urgent help from neighbors any time — day or night', color: '#FEE2E2', iconColor: '#DC2626' },
            ].map(({ icon: Icon, title, desc, color, iconColor }) => (
              <div key={title} style={{ textAlign: 'center', padding: 24 }}>
                <div style={{ width: 60, height: 60, borderRadius: 16, background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                  <Icon size={28} color={iconColor} />
                </div>
                <h3 style={{ color: 'white', fontSize: 18, marginBottom: 8 }}>{title}</h3>
                <p style={{ color: '#9CA3AF', fontSize: 14, lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      {!user && (
        <section style={{ padding: '60px 20px', textAlign: 'center', maxWidth: 600, margin: '0 auto' }}>
          <h2 style={{ fontSize: 30, marginBottom: 12 }}>Ready to join your neighborhood network?</h2>
          <p className="text-muted mb-4">Sign up free and connect with local services and people around you.</p>
          <Link to="/register" className="btn btn-primary btn-lg">Get Started Today</Link>
        </section>
      )}
    </div>
  );
};

const ProviderCard = ({ provider }) => {
  const cat = CATEGORIES.find(c => c.key === provider.category);
  return (
    <div className="card card-hover">
      <div style={{ padding: '20px 20px 16px' }}>
        <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
          <div style={{
            width: 48, height: 48, borderRadius: '50%', background: cat?.color || '#FEE8DE',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
          }}>
            {cat && <cat.icon size={22} color={cat.iconColor} />}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 600, fontSize: 15 }}>{provider.user?.name}</div>
            <div style={{ fontSize: 12, color: 'var(--brand-warm-gray)' }}>{provider.category}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
              <Star size={13} color="#F59E0B" fill="#F59E0B" />
              <span style={{ fontSize: 13, fontWeight: 600 }}>{provider.avgRating?.toFixed(1)}</span>
              <span style={{ fontSize: 12, color: 'var(--brand-warm-gray)' }}>({provider.totalReviews} reviews)</span>
            </div>
          </div>
          {provider.verified && (
            <span className="badge badge-green" style={{ fontSize: 11 }}>✓ Verified</span>
          )}
        </div>
        <p style={{ fontSize: 13, color: 'var(--brand-warm-gray)', marginTop: 12, lineHeight: 1.5 }}>
          {provider.description?.slice(0, 80)}...
        </p>
        <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--brand-orange)' }}>
            ₹{provider.hourlyRate}/hr
          </span>
          <Link to={`/services/${provider.id}`} className="btn btn-outline btn-sm">Book Now</Link>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
