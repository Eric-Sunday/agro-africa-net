import { useState } from 'react';
import { USER_ROLES, ROLE_META } from '../data/mockDatabase';

export default function RegisterSection() {
  const [selectedRole, setSelectedRole] = useState('');
  const [formData, setFormData]         = useState({ name: '', email: '', location: '' });
  const [submitted, setSubmitted]       = useState(false);

  const handleSubmit = e => {
    e.preventDefault();
    if (!selectedRole || !formData.name || !formData.email) return;
    setSubmitted(true);
  };

  const inputStyle = {
    width: '100%', padding: '13px 18px', borderRadius: '12px', boxSizing: 'border-box',
    border: '2px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.08)',
    color: 'white', fontSize: '0.95rem', outline: 'none', fontFamily: 'Inter, sans-serif',
    transition: 'border-color 0.2s',
  };

  if (submitted) {
    return (
      <section id="register" style={{ padding: '100px 24px', background: 'white' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center', background: 'linear-gradient(135deg,#f0faf4,white)', borderRadius: '28px', padding: '60px 40px', border: '2px solid rgba(82,183,136,0.3)', boxShadow: '0 30px 80px rgba(45,106,79,0.12)' }}>
          <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🎉</div>
          <h2 style={{ fontFamily: 'Playfair Display,serif', fontSize: '2rem', fontWeight: 800, color: '#1b4332', marginBottom: '16px' }}>
            Welcome to Agro Africa Net!
          </h2>
          <p style={{ color: '#4a5568', lineHeight: 1.8, fontSize: '1.05rem', marginBottom: '28px' }}>
            Your account as a <strong style={{ color: '#2d6a4f' }}>{ROLE_META[selectedRole] && ROLE_META[selectedRole].label}</strong> has been registered.
            Check <strong>{formData.email}</strong> to verify and get started!
          </p>
          <button onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', location: '' }); setSelectedRole(''); }} className="btn-primary">
            Register Another Account
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="register" style={{ padding: '100px 24px', background: 'white' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '60px', alignItems: 'center' }}>

          {/* Left */}
          <div>
            <div style={{ display: 'inline-block', background: 'rgba(82,183,136,0.1)', color: '#2d6a4f', padding: '6px 18px', borderRadius: '50px', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '16px' }}>
              Free To Join
            </div>
            <h2 className="section-title" style={{ marginBottom: '20px' }}>Start Your Agro Africa Journey Today</h2>
            <p style={{ color: '#4a5568', lineHeight: 1.8, fontSize: '1.05rem', marginBottom: '32px' }}>
              Join over 12,000 farmers, agribusiness owners, and field extension workers already
              transforming African agriculture through AgroNet.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {['100% Free to register', 'Mobile-friendly -- works on any phone', 'Verified profiles for security', 'Active in 18 African countries'].map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: 'linear-gradient(135deg,#2d6a4f,#52b788)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '0.7rem', fontWeight: 800, flexShrink: 0 }}>✓</div>
                  <span style={{ color: '#374151', fontWeight: 500 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Form */}
          <div style={{ background: 'linear-gradient(135deg,#1b4332 0%,#2d6a4f 100%)', borderRadius: '28px', padding: '44px', boxShadow: '0 30px 80px rgba(27,67,50,0.25)' }}>
            <h3 style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.5rem', fontWeight: 700, color: 'white', marginBottom: '28px' }}>
              Create Your Free Account
            </h3>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>

              {/* Role */}
              <div>
                <label style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.88rem', fontWeight: 600, display: 'block', marginBottom: '8px' }}>
                  I am joining as... *
                </label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {['Agribusiness_Employer', 'Job_Seeker', 'Field_Evangelist'].map(role => {
                    const meta     = ROLE_META[role];
                    const isActive = selectedRole === role;
                    return (
                      <label key={role} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 16px', borderRadius: '12px', border: '2px solid ' + (isActive ? '#74c69d' : 'rgba(255,255,255,0.15)'), background: isActive ? 'rgba(116,198,157,0.15)' : 'rgba(255,255,255,0.05)', cursor: 'pointer', transition: 'all 0.2s ease', color: 'white', fontWeight: 600, fontSize: '0.9rem' }}>
                        <input type="radio" name="role" value={role} checked={isActive} onChange={() => setSelectedRole(role)} style={{ display: 'none' }} />
                        <span>{meta.icon}</span>
                        {meta.label}
                        {isActive && <span style={{ marginLeft: 'auto', color: '#74c69d' }}>✓</span>}
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Fields */}
              {[
                { key: 'name',     label: 'Full Name *',       ph: 'e.g. Amara Diallo',      type: 'text' },
                { key: 'email',    label: 'Email Address *',   ph: 'you@example.com',         type: 'email' },
                { key: 'location', label: 'Country / Location',ph: 'e.g. Lagos, Nigeria',    type: 'text' },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.88rem', fontWeight: 600, display: 'block', marginBottom: '8px' }}>{f.label}</label>
                  <input
                    type={f.type} placeholder={f.ph} required={f.label.includes('*')}
                    value={formData[f.key]}
                    onChange={e => setFormData(p => ({ ...p, [f.key]: e.target.value }))}
                    style={inputStyle}
                    onFocus={e => { e.target.style.borderColor = '#74c69d'; }}
                    onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.15)'; }}
                  />
                </div>
              ))}

              <button type="submit" style={{ width: '100%', padding: '16px', background: 'linear-gradient(135deg,#52b788,#74c69d)', color: '#1b4332', fontWeight: 800, fontSize: '1.05rem', border: 'none', borderRadius: '12px', cursor: 'pointer', transition: 'all 0.3s ease', marginTop: '4px', fontFamily: 'Inter, sans-serif' }}
                onMouseEnter={e => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 10px 30px rgba(116,198,157,0.4)'; }}
                onMouseLeave={e => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = 'none'; }}
              >
                🌱 Create My Free Account
              </button>
              <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem' }}>
                By signing up, you agree to our Terms of Service.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
