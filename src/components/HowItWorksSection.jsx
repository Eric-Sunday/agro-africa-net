const STEPS = [
  { step: '01', icon: '👤', title: 'Create Your Profile', desc: 'Sign up free and choose your role: Agribusiness Employer, Job Seeker, or Field Evangelist. Complete your profile with skills, location, and credentials.', color: '#1b4332' },
  { step: '02', icon: '🔍', title: 'Discover Opportunities', desc: 'Browse thousands of agri-jobs, training programs, and knowledge resources tailored to your role and location across Africa.', color: '#2d6a4f' },
  { step: '03', icon: '🤝', title: 'Connect and Engage', desc: 'Apply to jobs, post openings, share farming guides, or attend field trainings hosted by Field Evangelists in your region.', color: '#40916c' },
  { step: '04', icon: '🚀', title: 'Grow and Thrive', desc: 'Build lasting agri-professional relationships, earn verified badges, and unlock a career or business that truly flourishes.', color: '#52b788' },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" style={{ padding: '100px 24px', background: '#f0faf4' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        <div style={{ textAlign: 'center', marginBottom: '70px' }}>
          <div style={{ display: 'inline-block', background: 'rgba(82,183,136,0.15)', color: '#2d6a4f', padding: '6px 18px', borderRadius: '50px', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '16px' }}>
            Simple and Powerful
          </div>
          <h2 className="section-title" style={{ marginBottom: '16px' }}>How Agro Africa Net Works</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Getting started takes less than 3 minutes. Here is your journey from sign-up to success.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '28px' }}>
          {STEPS.map(s => (
            <div
              key={s.step}
              style={{ background: 'white', borderRadius: '24px', padding: '36px 28px', border: '1px solid rgba(82,183,136,0.15)', transition: 'all 0.3s ease', position: 'relative', overflow: 'hidden' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 20px 50px rgba(45,106,79,0.15)'; e.currentTarget.style.borderColor = s.color; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'rgba(82,183,136,0.15)'; }}
            >
              <div style={{ position: 'absolute', top: '-10px', right: '-10px', fontSize: '5rem', fontWeight: 900, color: 'rgba(82,183,136,0.06)', fontFamily: 'Playfair Display,serif', lineHeight: 1, userSelect: 'none' }}>
                {s.step}
              </div>
              <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', borderRadius: '50%', background: s.color, color: 'white', fontSize: '0.8rem', fontWeight: 800, marginBottom: '20px' }}>
                {s.step}
              </div>
              <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>{s.icon}</div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#1b4332', marginBottom: '12px' }}>{s.title}</h3>
              <p style={{ color: '#4a5568', lineHeight: 1.7, fontSize: '0.95rem' }}>{s.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '60px' }}>
          <a href="#register" className="btn-primary" style={{ fontSize: '1.05rem', padding: '16px 40px' }}>
            Start Your Journey Today
          </a>
        </div>
      </div>
    </section>
  );
}
