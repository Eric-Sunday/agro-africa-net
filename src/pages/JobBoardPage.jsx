import { useState } from 'react';
import { useApp } from '../context/AppContext';

const TYPE_COLORS = {
  'Full-Time': { bg: '#d1fae5', text: '#065f46' },
  'Contract':  { bg: '#fef3c7', text: '#92400e' },
  'Part-Time': { bg: '#dbeafe', text: '#1e40af' },
  'Internship':{ bg: '#ede9fe', text: '#5b21b6' },
};

/* ── Job Card ─────────────────────────────────────────────── */
function JobCard({ job }) {
  const tc = TYPE_COLORS[job.type] || { bg: '#f3f4f6', text: '#374151' };
  return (
    <div
      style={{ background: 'white', borderRadius: '20px', padding: '24px 28px', border: '1px solid rgba(82,183,136,0.15)', transition: 'all 0.3s ease', cursor: 'default' }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateX(6px)'; e.currentTarget.style.boxShadow = '0 15px 40px rgba(45,106,79,0.12)'; e.currentTarget.style.borderColor = '#52b788'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateX(0)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'rgba(82,183,136,0.15)'; }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'linear-gradient(135deg,#1b4332,#2d6a4f)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: '1.1rem', flexShrink: 0 }}>
            {(job.company || 'A').charAt(0)}
          </div>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#1b4332', marginBottom: '2px' }}>{job.title}</h3>
            <span style={{ fontSize: '0.82rem', color: '#6b7280' }}>{job.company || 'Posted by Employer'}</span>
          </div>
        </div>
        <span style={{ background: tc.bg, color: tc.text, padding: '4px 14px', borderRadius: '50px', fontSize: '0.75rem', fontWeight: 700, flexShrink: 0 }}>{job.type}</span>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginBottom: '12px', color: '#6b7280', fontSize: '0.85rem' }}>
        <span>📍 {job.location}</span>
        <span>💰 {job.salary}</span>
        {job.postedAt && <span>🗓 {job.postedAt}</span>}
      </div>

      {job.tags && job.tags.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
          {job.tags.map(t => (
            <span key={t} style={{ background: 'rgba(82,183,136,0.1)', color: '#2d6a4f', padding: '3px 12px', borderRadius: '50px', fontSize: '0.75rem', fontWeight: 600 }}>{t}</span>
          ))}
        </div>
      )}

      <button className="btn-primary" style={{ padding: '9px 22px', fontSize: '0.85rem' }}>Apply Now</button>
    </div>
  );
}

/* ── Post Job Modal ───────────────────────────────────────── */
function PostJobModal({ onClose }) {
  const { addJob } = useApp();
  const [form, setForm]     = useState({ title: '', company: '', location: '', salary: '', type: 'Full-Time', skills: '' });
  const [success, setSuccess] = useState(false);

  const update = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = e => {
    e.preventDefault();
    var skillTags = form.skills.split(',').map(s => s.trim()).filter(Boolean);
    addJob({ title: form.title, company: form.company, location: form.location, type: form.type, salary: form.salary, tags: skillTags });
    setSuccess(true);
    setTimeout(onClose, 2200);
  };

  const inp = {
    width: '100%', padding: '11px 15px', borderRadius: '10px', boxSizing: 'border-box',
    border: '1.5px solid rgba(82,183,136,0.3)', background: '#f8faf8',
    fontSize: '0.92rem', color: '#1a1a1a', outline: 'none',
    fontFamily: 'Inter, sans-serif', transition: 'border-color 0.2s',
  };

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 2000, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }} onClick={onClose}>
      <div style={{ background: 'white', borderRadius: '24px', padding: '40px', maxWidth: '540px', width: '100%', boxShadow: '0 40px 100px rgba(0,0,0,0.25)', maxHeight: '90vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
        {success ? (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ fontSize: '3rem', marginBottom: '14px' }}>🎉</div>
            <h3 style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.4rem', color: '#1b4332', marginBottom: '10px' }}>Job Posted Successfully!</h3>
            <p style={{ color: '#4a5568' }}>Your listing is now live on the Job Board.</p>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2 style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.4rem', fontWeight: 800, color: '#1b4332', margin: 0 }}>📋 Post a New Job</h2>
              <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '1.3rem', cursor: 'pointer', color: '#6b7280' }}>✕</button>
            </div>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { key: 'title',    label: 'Job Title *',              ph: 'e.g. Farm Manager, Soil Scientist' },
                { key: 'company',  label: 'Company / Farm Name *',    ph: 'e.g. GreenFields Nigeria Ltd' },
                { key: 'location', label: 'Farm Location *',          ph: 'e.g. Ogun State, Nigeria' },
                { key: 'salary',   label: 'Monthly Salary *',         ph: 'e.g. N180,000/month' },
              ].map(({ key, label, ph }) => (
                <div key={key}>
                  <label style={{ fontWeight: 600, fontSize: '0.85rem', color: '#374151', display: 'block', marginBottom: '6px' }}>{label}</label>
                  <input type="text" required placeholder={ph} value={form[key]} onChange={e => update(key, e.target.value)} style={inp}
                    onFocus={e => { e.target.style.borderColor = '#52b788'; }} onBlur={e => { e.target.style.borderColor = 'rgba(82,183,136,0.3)'; }} />
                </div>
              ))}

              <div>
                <label style={{ fontWeight: 600, fontSize: '0.85rem', color: '#374151', display: 'block', marginBottom: '6px' }}>Job Type</label>
                <select value={form.type} onChange={e => update('type', e.target.value)} style={{ ...inp, cursor: 'pointer' }}>
                  {['Full-Time', 'Contract', 'Part-Time', 'Internship'].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>

              <div>
                <label style={{ fontWeight: 600, fontSize: '0.85rem', color: '#374151', display: 'block', marginBottom: '6px' }}>
                  Niche Required Skills <span style={{ color: '#9ca3af', fontWeight: 400 }}>(comma-separated)</span>
                </label>
                <input type="text" placeholder="e.g. Soil Pathology, Precision Aquaculture, Greenhouse Agronomy" value={form.skills} onChange={e => update('skills', e.target.value)} style={inp}
                  onFocus={e => { e.target.style.borderColor = '#52b788'; }} onBlur={e => { e.target.style.borderColor = 'rgba(82,183,136,0.3)'; }} />
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: '1rem', marginTop: '6px' }}>
                🌾 Post This Job
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

/* ── Job Board Page ───────────────────────────────────────── */
export default function JobBoardPage() {
  const { jobs }                    = useApp();
  const [search, setSearch]         = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [showModal, setShowModal]   = useState(false);

  const filtered = jobs.filter(j => {
    var q           = search.toLowerCase();
    var matchSearch = !q || (j.title || '').toLowerCase().indexOf(q) !== -1 || (j.location || '').toLowerCase().indexOf(q) !== -1 || (j.tags || []).some(t => t.toLowerCase().indexOf(q) !== -1);
    var matchType   = typeFilter === 'All' || j.type === typeFilter;
    return matchSearch && matchType;
  });

  return (
    <div style={{ minHeight: '100vh', background: '#f0faf4', paddingTop: '80px' }}>
      {showModal && <PostJobModal onClose={() => setShowModal(false)} />}

      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg,#1b4332,#2d6a4f)', padding: '60px 24px 40px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px', marginBottom: '28px' }}>
            <div>
              <div style={{ color: '#74c69d', fontSize: '0.82rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>💼 Job Board</div>
              <h1 style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 800, color: 'white', marginBottom: '8px' }}>Africa's Agri-Job Board</h1>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem', margin: 0 }}>{jobs.length} live listings across 18 African countries</p>
            </div>
            <button id="post-job-btn" onClick={() => setShowModal(true)} className="btn-primary" style={{ background: 'linear-gradient(135deg,#52b788,#74c69d)', color: '#1b4332', fontWeight: 800 }}>
              + Post a Job
            </button>
          </div>

          {/* Search + Filters */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <input
              id="job-search"
              type="text"
              placeholder="Search by title, location, or skill..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ flex: 1, minWidth: '200px', padding: '12px 16px', borderRadius: '10px', border: '1.5px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.1)', color: 'white', fontSize: '0.9rem', outline: 'none', fontFamily: 'Inter, sans-serif' }}
            />
            {['All', 'Full-Time', 'Contract', 'Part-Time'].map(t => (
              <button key={t} id={'filter-' + t} onClick={() => setTypeFilter(t)} style={{ padding: '11px 18px', borderRadius: '10px', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', border: '1.5px solid ' + (typeFilter === t ? '#74c69d' : 'rgba(255,255,255,0.25)'), background: typeFilter === t ? '#74c69d' : 'rgba(255,255,255,0.08)', color: typeFilter === t ? '#1b4332' : 'white', transition: 'all 0.2s', fontFamily: 'Inter, sans-serif' }}>
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Listings */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '36px 24px' }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 20px', color: '#6b7280' }}>
            <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🔍</div>
            <p style={{ fontSize: '1.05rem' }}>No jobs match your search. Try different keywords.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {filtered.map(job => <JobCard key={job.id} job={job} />)}
          </div>
        )}
      </div>
    </div>
  );
}
