const FEATURES = [
  { icon: '🌱', title: 'Rooted in African Agriculture', text: 'Built by Africans, for Africans. Our platform understands the unique challenges and opportunities across different agricultural zones on the continent.' },
  { icon: '🤝', title: 'Bridging the Skills Gap', text: 'We connect trained agri-workers with employers who need them. No more talent shortages -- skilled farmers are just a search away.' },
  { icon: '📡', title: 'Field-to-Platform Knowledge', text: 'Field Evangelists share practical, proven farming knowledge directly from the field, helping small-holder farmers improve yields and incomes.' },
  { icon: '📱', title: 'Mobile-First Design', text: 'Designed to work on basic smartphones with low data usage, ensuring even rural farmers can access opportunities from wherever they are.' },
  { icon: '🔒', title: 'Verified Profiles', text: 'Every employer and worker goes through a verification process so you can trust who you are connecting with across the platform.' },
  { icon: '🌍', title: 'Pan-African Reach', text: 'Active in 18 African countries and growing. Whether you are in Lagos, Nairobi, Accra, or Dar es Salaam -- Agro Africa Net is here for you.' },
];

const STATS = [
  { num: '18',   label: 'Countries', icon: '🌍' },
  { num: '12K+', label: 'Members',   icon: '👥' },
  { num: '3.8K+',label: 'Job Listings',icon: '💼' },
  { num: '210+', label: 'Trainings', icon: '📚' },
];

export default function AboutSection() {
  return (
    <section id="about" style={{ padding: '100px 24px', background: 'white' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '70px' }}>
          <div style={{
            display: 'inline-block', background: 'rgba(82,183,136,0.1)', color: '#2d6a4f',
            padding: '6px 18px', borderRadius: '50px', fontSize: '0.85rem', fontWeight: 700,
            letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '16px',
          }}>About Agro Africa Net</div>
          <h2 className="section-title" style={{ marginBottom: '16px' }}>What Is Agro Africa Net?</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Agro Africa Net (AgroNet) is Africa's premier digital agri-employment and agricultural
            knowledge-sharing platform, designed to empower every link in the agricultural value chain.
          </p>
        </div>

        {/* Mission Banner */}
        <div style={{
          background: 'linear-gradient(135deg,#1b4332 0%,#2d6a4f 50%,#40916c 100%)',
          borderRadius: '24px', padding: '50px 48px', marginBottom: '70px',
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '40px', alignItems: 'center',
        }}>
          <div>
            <h3 style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 800, color: 'white', marginBottom: '16px' }}>
              Our Mission
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.82)', lineHeight: 1.8, fontSize: '1.05rem' }}>
              To transform African agriculture by making agri-employment and knowledge accessible,
              transparent, and efficient for every farmer, agribusiness, and extension worker on the continent.
            </p>
            <a href="#register" className="btn-primary" style={{ marginTop: '28px', display: 'inline-flex' }}>
              Join the Movement
            </a>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            {STATS.map(s => (
              <div key={s.label} style={{
                background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: '16px', padding: '20px', textAlign: 'center',
              }}>
                <div style={{ fontSize: '1.8rem', marginBottom: '4px' }}>{s.icon}</div>
                <div style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.6rem', fontWeight: 800, color: '#74c69d' }}>{s.num}</div>
                <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.85rem', marginTop: '2px' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Features Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '28px' }}>
          {FEATURES.map(feat => (
            <div
              key={feat.title}
              style={{ padding: '32px', borderRadius: '20px', border: '1px solid rgba(82,183,136,0.15)', background: '#f8faf8', transition: 'all 0.3s ease' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 20px 50px rgba(45,106,79,0.12)'; e.currentTarget.style.borderColor = 'rgba(82,183,136,0.4)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'rgba(82,183,136,0.15)'; }}
            >
              <div style={{ width: '52px', height: '52px', background: 'linear-gradient(135deg,rgba(45,106,79,0.1),rgba(82,183,136,0.15))', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem', marginBottom: '18px' }}>
                {feat.icon}
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1b4332', marginBottom: '10px' }}>{feat.title}</h3>
              <p style={{ color: '#4a5568', lineHeight: 1.7, fontSize: '0.95rem' }}>{feat.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
