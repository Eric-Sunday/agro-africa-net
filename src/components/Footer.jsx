export default function Footer() {
  const year = new Date().getFullYear();

  const links = {
    Platform: ['Find Jobs', 'Post a Job', 'Agri Trainings', 'Field Evangelists', 'Knowledge Hub'],
    Company:  ['About Us', 'Our Mission', 'Careers', 'Press', 'Blog'],
    Support:  ['Help Center', 'Contact Us', 'Privacy Policy', 'Terms of Service', 'Guidelines'],
    Countries:['Nigeria', 'Ghana', 'Kenya', 'Ethiopia', 'South Africa', 'Tanzania'],
  };

  const socialIcons = ['X', 'in', 'f', 'YT'];

  return (
    <footer id="contact" style={{ background: '#0d2b1c', color: 'white', padding: '80px 24px 30px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Top */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '40px', marginBottom: '60px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <img src="/agro_logo.png" alt="Agro Africa Net" style={{ width: 36, height: 36, borderRadius: '8px' }} />
              <span style={{ fontFamily: 'Playfair Display,serif', fontWeight: 800, fontSize: '1.2rem', color: 'white' }}>
                Agro <span style={{ color: '#52b788' }}>Africa</span> Net
              </span>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, fontSize: '0.9rem', marginBottom: '24px' }}>
              Transforming African agriculture through smart connections, knowledge sharing, and agri-employment.
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              {socialIcons.map((icon, i) => (
                <a key={i} href="#" style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.75rem', transition: 'all 0.2s ease' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(82,183,136,0.2)'; e.currentTarget.style.color = '#74c69d'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <h4 style={{ fontWeight: 700, fontSize: '0.88rem', color: '#74c69d', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '18px' }}>
                {group}
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {items.map(item => (
                  <li key={item}>
                    <a href="#" style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.2s' }}
                      onMouseEnter={e => { e.target.style.color = '#74c69d'; }}
                      onMouseLeave={e => { e.target.style.color = 'rgba(255,255,255,0.5)'; }}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div style={{ background: 'rgba(82,183,136,0.08)', border: '1px solid rgba(82,183,136,0.2)', borderRadius: '20px', padding: '36px', marginBottom: '50px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '24px', alignItems: 'center' }}>
          <div>
            <h4 style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.3rem', fontWeight: 700, color: 'white', marginBottom: '8px' }}>
              🌾 Stay Updated
            </h4>
            <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.9rem' }}>
              Get the latest agri-jobs and farming knowledge delivered weekly.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <input type="email" placeholder="your@email.com" style={{ flex: 1, minWidth: '200px', padding: '12px 18px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.06)', color: 'white', fontSize: '0.9rem', outline: 'none', fontFamily: 'Inter, sans-serif' }} />
            <button className="btn-primary" style={{ padding: '12px 24px', fontSize: '0.9rem' }}>Subscribe</button>
          </div>
        </div>

        {/* Bottom */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '28px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' }}>
            {'\u00A9'} {year} Agro Africa Net. All rights reserved. Built with love for Africa.
          </p>
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem' }}>
            🌍 Proudly African · 🌱 Sustainably Built
          </p>
        </div>
      </div>
    </footer>
  );
}
