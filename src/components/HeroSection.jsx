export default function HeroSection() {
  return (
    <section id="home" style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
      {/* Background */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(/hero_farmland.png)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
      {/* Overlay */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg,rgba(27,67,50,0.88) 0%,rgba(45,106,79,0.75) 50%,rgba(64,145,108,0.6) 100%)' }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 10, maxWidth: '1200px', margin: '0 auto', padding: '100px 24px 60px', width: '100%' }}>
        <div style={{ maxWidth: '700px' }}>

          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(116,198,157,0.15)', border: '1px solid rgba(116,198,157,0.4)',
            borderRadius: '50px', padding: '8px 18px', marginBottom: '28px',
            color: '#b7e4c7', fontSize: '0.88rem', fontWeight: 600,
            animation: 'fadeInUp 0.6s ease-out forwards',
          }}>
            🌍 Africa's #1 Agricultural Network
          </div>

          {/* Headline */}
          <h1 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(2.4rem, 5vw, 4rem)',
            fontWeight: 800, color: 'white', lineHeight: 1.15,
            marginBottom: '24px', animation: 'fadeInUp 0.8s ease-out 0.1s both',
          }}>
            Connecting <span style={{ color: '#74c69d' }}>Africa's</span> Agri-Talent with Opportunity
          </h1>

          {/* Sub */}
          <p style={{
            fontSize: 'clamp(1rem,2vw,1.2rem)', color: 'rgba(255,255,255,0.82)',
            lineHeight: 1.8, marginBottom: '40px',
            animation: 'fadeInUp 0.8s ease-out 0.2s both',
          }}>
            Agro Africa Net is a smart agri-employment and knowledge platform built for the African farmer,
            agribusiness owner, and field extension worker. Find jobs, post opportunities, share knowledge
            -- all in one place.
          </p>

          {/* CTAs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', animation: 'fadeInUp 0.8s ease-out 0.3s both' }}>
            <a href="#register" className="btn-primary" style={{ fontSize: '1.05rem', padding: '16px 36px' }}>
              🚀 Join Free Today
            </a>
            <a href="#about" style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              color: 'white', textDecoration: 'none', fontWeight: 600,
              fontSize: '1.05rem', padding: '16px 32px', borderRadius: '50px',
              border: '2px solid rgba(255,255,255,0.4)', transition: 'all 0.3s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
            >
              Learn More
            </a>
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px', marginTop: '60px', animation: 'fadeInUp 0.8s ease-out 0.5s both' }}>
            {[
              { value: '12,480+', label: 'Registered Members' },
              { value: '3,870+',  label: 'Active Job Listings' },
              { value: '18',      label: 'African Countries' },
            ].map(s => (
              <div key={s.label}>
                <div style={{ fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 800, color: '#74c69d', fontFamily: 'Playfair Display, serif' }}>
                  {s.value}
                </div>
                <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.65)', marginTop: '2px' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: '30px', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
        color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem',
        animation: 'float 2s ease-in-out infinite',
      }}>
        <span>Scroll</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M5 12l7 7 7-7"/>
        </svg>
      </div>
    </section>
  );
}
