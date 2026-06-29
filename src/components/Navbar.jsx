import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const NAV_LINKS = [
  { label: 'Home',      to: '/',         icon: '🏠' },
  { label: 'Job Board', to: '/jobs',      icon: '💼' },
  { label: 'Profile',   to: '/profile',   icon: '👤' },
  { label: 'Kilombo',   to: '/kilombo',   icon: '🌍' },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const location = useLocation();
  const isHome   = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const frosted = !isHome || scrolled;

  const navBg = frosted ? 'rgba(27,67,50,0.97)' : 'transparent';
  const navPad = frosted ? '12px 0' : '20px 0';
  const navShadow = frosted ? '0 4px 30px rgba(0,0,0,0.2)' : 'none';

  return (
    <nav
      id="navbar"
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        transition: 'all 0.4s ease',
        background: navBg,
        backdropFilter: frosted ? 'blur(20px)' : 'none',
        boxShadow: navShadow,
        padding: navPad,
      }}
    >
      <div style={{
        maxWidth: '1200px', margin: '0 auto', padding: '0 24px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <img src="/agro_logo.png" alt="Agro Africa Net" style={{ width: 40, height: 40, objectFit: 'contain', borderRadius: '8px' }} />
          <span style={{ fontFamily: 'Playfair Display, serif', fontWeight: 800, fontSize: '1.3rem', color: 'white' }}>
            Agro <span style={{ color: '#74c69d' }}>Africa</span> Net
          </span>
        </NavLink>

        {/* Desktop Links */}
        <ul style={{ display: 'flex', alignItems: 'center', gap: '4px', listStyle: 'none', margin: 0, padding: 0 }} className="desktop-nav">
          {NAV_LINKS.map(link => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                style={({ isActive }) => ({
                  display: 'flex', alignItems: 'center', gap: '6px',
                  color: isActive ? '#74c69d' : 'rgba(255,255,255,0.85)',
                  textDecoration: 'none',
                  fontWeight: isActive ? 700 : 500,
                  fontSize: '0.95rem',
                  padding: '8px 14px',
                  borderRadius: '8px',
                  background: isActive ? 'rgba(116,198,157,0.12)' : 'transparent',
                  border: isActive ? '1px solid rgba(116,198,157,0.25)' : '1px solid transparent',
                  transition: 'all 0.2s ease',
                })}
              >
                <span style={{ fontSize: '0.85rem' }}>{link.icon}</span>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <NavLink
            to="/profile"
            className="btn-primary"
            style={{ padding: '10px 22px', fontSize: '0.9rem' }}
          >
            My Profile
          </NavLink>
          <button
            id="hamburger-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display: 'none', background: 'none', border: 'none',
              color: 'white', cursor: 'pointer', padding: '8px', fontSize: '1.5rem',
            }}
            aria-label="Toggle menu"
          >
            {menuOpen ? 'x' : '\u2630'}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{ background: 'rgba(27,67,50,0.98)', padding: '16px 24px', borderTop: '1px solid rgba(116,198,157,0.2)' }}>
          {NAV_LINKS.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setMenuOpen(false)}
              style={({ isActive }) => ({
                display: 'flex', alignItems: 'center', gap: '10px',
                color: isActive ? '#74c69d' : 'rgba(255,255,255,0.9)',
                textDecoration: 'none',
                fontWeight: isActive ? 700 : 500,
                padding: '13px 0',
                borderBottom: '1px solid rgba(116,198,157,0.1)',
                fontSize: '1rem',
              })}
            >
              {link.icon} {link.label}
            </NavLink>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          #hamburger-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
