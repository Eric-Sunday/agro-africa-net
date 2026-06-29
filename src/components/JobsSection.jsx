import { useApp } from '../context/AppContext';

const TYPE_COLORS = {
  'Full-Time': { bg: '#d1fae5', text: '#065f46' },
  'Contract':  { bg: '#fef3c7', text: '#92400e' },
  'Part-Time': { bg: '#dbeafe', text: '#1e40af' },
};

export default function JobsSection() {
  const { jobs } = useApp();
  const displayJobs = jobs.slice(0, 3);

  return (
    <section id="jobs" style={{ padding: '100px 24px', background: '#f0faf4' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div style={{ display: 'inline-block', background: 'rgba(82,183,136,0.15)', color: '#2d6a4f', padding: '6px 18px', borderRadius: '50px', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '16px' }}>
            Latest Opportunities
          </div>
          <h2 className="section-title" style={{ marginBottom: '16px' }}>Fresh Agri-Job Listings</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Hand-picked agri-employment opportunities from verified employers across Africa.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {displayJobs.map(job => {
            const tc = TYPE_COLORS[job.type] || { bg: '#f3f4f6', text: '#374151' };
            return (
              <div
                key={job.id}
                style={{ background: 'white', borderRadius: '20px', padding: '28px 32px', border: '1px solid rgba(82,183,136,0.15)', transition: 'all 0.3s ease', display: 'grid', gridTemplateColumns: '1fr auto', gap: '20px', alignItems: 'center' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateX(6px)'; e.currentTarget.style.boxShadow = '0 15px 40px rgba(45,106,79,0.12)'; e.currentTarget.style.borderColor = '#52b788'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateX(0)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'rgba(82,183,136,0.15)'; }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', flexWrap: 'wrap' }}>
                    <span style={{ background: 'linear-gradient(135deg,#1b4332,#2d6a4f)', color: 'white', width: '38px', height: '38px', borderRadius: '10px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1rem', flexShrink: 0 }}>
                      {job.company ? job.company.charAt(0) : 'A'}
                    </span>
                    <div>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1b4332', marginBottom: '2px' }}>{job.title}</h3>
                      <span style={{ fontSize: '0.85rem', color: '#6b7280' }}>{job.company}</span>
                    </div>
                    <span style={{ background: tc.bg, color: tc.text, padding: '3px 12px', borderRadius: '50px', fontSize: '0.78rem', fontWeight: 700, marginLeft: 'auto' }}>
                      {job.type}
                    </span>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginBottom: '14px', color: '#6b7280', fontSize: '0.88rem' }}>
                    <span>📍 {job.location}</span>
                    <span>💰 {job.salary}</span>
                    {job.postedAt && <span>🗓 {job.postedAt}</span>}
                  </div>
                  {job.tags && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {job.tags.map(tag => (
                        <span key={tag} style={{ background: 'rgba(82,183,136,0.1)', color: '#2d6a4f', padding: '4px 12px', borderRadius: '50px', fontSize: '0.78rem', fontWeight: 600 }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div style={{ flexShrink: 0 }}>
                  <a href="#register" className="btn-primary" style={{ padding: '10px 22px', fontSize: '0.9rem', whiteSpace: 'nowrap' }}>
                    Apply Now
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <a href="/jobs" className="btn-outline">View All 3,870+ Jobs</a>
        </div>
      </div>
    </section>
  );
}
