import { useState } from 'react';
import { ROLE_META, USER_ROLES } from '../data/mockDatabase';

export default function RolesSection() {
  const [activeRole, setActiveRole] = useState('Job_Seeker');
  const roles  = ['Agribusiness_Employer', 'Job_Seeker', 'Field_Evangelist'];
  const active = ROLE_META[activeRole];

  return (
    <section id="roles" style={{ padding: '100px 24px', background: 'white' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div style={{ display: 'inline-block', background: 'rgba(82,183,136,0.1)', color: '#2d6a4f', padding: '6px 18px', borderRadius: '50px', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '16px' }}>
            Choose Your Role
          </div>
          <h2 className="section-title" style={{ marginBottom: '16px' }}>Who Is Agro Africa Net For?</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Three powerful roles designed to serve every part of the agricultural ecosystem.
          </p>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '48px' }}>
          {roles.map(role => {
            const meta     = ROLE_META[role];
            const isActive = role === activeRole;
            return (
              <button
                key={role}
                id={'role-tab-' + role}
                onClick={() => setActiveRole(role)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  padding: '12px 24px', borderRadius: '50px',
                  border: '2px solid ' + (isActive ? meta.color : 'rgba(82,183,136,0.2)'),
                  background: isActive ? meta.color : 'white',
                  color: isActive ? 'white' : '#2d6a4f',
                  fontWeight: 600, fontSize: '0.95rem', cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: isActive ? '0 8px 25px ' + meta.color + '40' : 'none',
                  fontFamily: 'Inter, sans-serif',
                }}
              >
                <span style={{ fontSize: '1.2rem' }}>{meta.icon}</span>
                {meta.label}
              </button>
            );
          })}
        </div>

        {/* Details Card */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))',
          gap: '40px', alignItems: 'center',
          background: 'linear-gradient(135deg,#f0faf4 0%,white 100%)',
          borderRadius: '28px', padding: '50px',
          border: '2px solid ' + active.color + '20',
          boxShadow: '0 20px 60px ' + active.color + '15',
          transition: 'all 0.4s ease',
        }}>
          <div>
            <div style={{ fontSize: '4rem', marginBottom: '20px', animation: 'float 4s ease-in-out infinite' }}>
              {active.icon}
            </div>
            <h3 style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.8rem', fontWeight: 800, color: active.color, marginBottom: '16px' }}>
              {active.label}
            </h3>
            <p style={{ color: '#4a5568', lineHeight: 1.8, fontSize: '1.05rem', marginBottom: '28px' }}>
              {active.description}
            </p>
            <a href="#register" className="btn-primary" style={{ background: 'linear-gradient(135deg,' + active.color + ',#74c69d)' }}>
              Register as {active.label}
            </a>
          </div>

          <div>
            <h4 style={{ fontWeight: 700, color: '#1b4332', marginBottom: '20px', fontSize: '1.05rem' }}>
              What you get:
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {active.benefits.map(benefit => (
                <li key={benefit} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <div style={{
                    width: '24px', height: '24px', borderRadius: '50%',
                    background: active.color + '20', border: '2px solid ' + active.color,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0, fontSize: '0.7rem', color: active.color, fontWeight: 800, marginTop: '1px',
                  }}>✓</div>
                  <span style={{ color: '#374151', lineHeight: 1.6 }}>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
