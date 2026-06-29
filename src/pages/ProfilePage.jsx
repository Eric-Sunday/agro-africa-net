import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { mapDreamToRole } from '../utils/dreamToRoleEngine';

/* ── Timeline Step ─────────────────────────────────────────── */
function TimelineStep({ step, index, visible }) {
  const LC = {
    Foundation:   { bg: '#d1fae5', text: '#065f46', dot: '#10b981' },
    Intermediate: { bg: '#fef3c7', text: '#92400e', dot: '#f59e0b' },
    Advanced:     { bg: '#fee2e2', text: '#991b1b', dot: '#ef4444' },
  };
  const lc = LC[step.level] || { bg: '#f3f4f6', text: '#374151', dot: '#6b7280' };

  return (
    <div style={{ display: 'flex', gap: '16px', opacity: visible ? 1 : 0, transform: visible ? 'translateX(0)' : 'translateX(-30px)', transition: 'all 0.5s ease ' + (index * 0.12) + 's' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
        <div style={{ width: '14px', height: '14px', borderRadius: '50%', background: lc.dot, border: '3px solid white', boxShadow: '0 0 0 3px ' + lc.dot + '40', zIndex: 1 }} />
        {index < 4 && <div style={{ width: '2px', flex: 1, background: 'rgba(82,183,136,0.2)', minHeight: '36px' }} />}
      </div>
      <div style={{ flex: 1, background: 'white', borderRadius: '12px', padding: '14px 18px', border: '1px solid ' + lc.bg, marginBottom: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px', flexWrap: 'wrap', gap: '6px' }}>
          <span style={{ background: lc.bg, color: lc.text, padding: '2px 10px', borderRadius: '50px', fontSize: '0.72rem', fontWeight: 700 }}>{step.level}</span>
          <span style={{ fontSize: '0.75rem', color: '#9ca3af' }}>⏱ {step.duration}</span>
        </div>
        <p style={{ fontWeight: 600, color: '#1b4332', fontSize: '0.9rem', lineHeight: 1.5, margin: 0 }}>{step.label}</p>
      </div>
    </div>
  );
}

/* ── Mini Job Card ─────────────────────────────────────────── */
function MiniJobCard({ job, visible, delay }) {
  return (
    <div style={{ background: 'white', borderRadius: '14px', padding: '16px 18px', border: '1px solid rgba(82,183,136,0.2)', marginBottom: '12px', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.5s ease ' + delay + 's' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', marginBottom: '8px' }}>
        <div>
          <h4 style={{ fontWeight: 700, color: '#1b4332', fontSize: '0.9rem', marginBottom: '2px' }}>{job.title}</h4>
          <span style={{ fontSize: '0.78rem', color: '#6b7280' }}>{job.company}</span>
        </div>
        <span style={{ background: '#d1fae5', color: '#065f46', padding: '3px 10px', borderRadius: '50px', fontSize: '0.72rem', fontWeight: 700, flexShrink: 0 }}>{job.type}</span>
      </div>
      <div style={{ display: 'flex', gap: '14px', fontSize: '0.78rem', color: '#6b7280', flexWrap: 'wrap', marginBottom: '10px' }}>
        <span>📍 {job.location}</span>
        <span>💰 {job.salary}</span>
      </div>
      <a href="/jobs" className="btn-primary" style={{ padding: '7px 16px', fontSize: '0.78rem' }}>Apply Now</a>
    </div>
  );
}

/* ── Dream-to-Role Mapper ─────────────────────────────────── */
function DreamToRoleMapper() {
  const { jobs }               = useApp();
  const [dream, setDream]      = useState('');
  const [roadmap, setRoadmap]  = useState(null);
  const [loading, setLoading]  = useState(false);
  const [visible, setVisible]  = useState(false);

  const examples = [
    'I want to manage a commercial hydroponic farm',
    'I dream of becoming a precision aquaculture specialist',
    'I want to restore degraded land through soil science',
    'I want to use drones for precision farming',
  ];

  const handleMap = () => {
    if (!dream.trim()) return;
    setLoading(true);
    setVisible(false);
    setRoadmap(null);
    setTimeout(() => {
      var result = mapDreamToRole(dream, jobs);
      setRoadmap(result);
      setLoading(false);
      setTimeout(() => setVisible(true), 80);
    }, 900);
  };

  return (
    <div style={{ marginTop: '48px' }}>
      {/* Input Card */}
      <div style={{ background: 'linear-gradient(135deg,#1b4332,#2d6a4f)', borderRadius: '24px', padding: '36px', marginBottom: '28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
          <span style={{ fontSize: '2rem' }}>🧭</span>
          <h2 style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.5rem', fontWeight: 800, color: 'white', margin: 0 }}>
            Dream-to-Role Mapper
          </h2>
        </div>
        <p style={{ color: 'rgba(255,255,255,0.75)', marginBottom: '20px', lineHeight: 1.7 }}>
          Type your ultimate agricultural career dream. Our engine instantly maps a personalised
          roadmap with skills, badges, and matching live job openings.
        </p>

        <textarea
          id="dream-input"
          placeholder="e.g. I want to manage a commercial hydroponic farm in Nigeria..."
          value={dream}
          onChange={e => setDream(e.target.value)}
          rows={3}
          style={{ width: '100%', padding: '14px 18px', borderRadius: '12px', border: '2px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.1)', color: 'white', fontSize: '0.95rem', resize: 'vertical', outline: 'none', boxSizing: 'border-box', fontFamily: 'Inter, sans-serif', lineHeight: 1.6, transition: 'border-color 0.2s' }}
          onFocus={e => { e.target.style.borderColor = '#74c69d'; }}
          onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.2)'; }}
        />

        {/* Examples */}
        <div style={{ marginTop: '10px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem', alignSelf: 'center' }}>Try:</span>
          {examples.map(ex => (
            <button key={ex} onClick={() => setDream(ex)} style={{ background: 'rgba(116,198,157,0.15)', border: '1px solid rgba(116,198,157,0.3)', color: '#b7e4c7', padding: '4px 12px', borderRadius: '50px', fontSize: '0.75rem', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>
              {ex.length > 38 ? ex.substring(0, 38) + '...' : ex}
            </button>
          ))}
        </div>

        <button
          id="map-career-btn"
          onClick={handleMap}
          disabled={loading || !dream.trim()}
          style={{ marginTop: '18px', padding: '13px 32px', background: dream.trim() ? 'linear-gradient(135deg,#52b788,#74c69d)' : 'rgba(255,255,255,0.15)', color: dream.trim() ? '#1b4332' : 'rgba(255,255,255,0.4)', border: 'none', borderRadius: '50px', fontWeight: 800, fontSize: '1rem', cursor: dream.trim() ? 'pointer' : 'not-allowed', transition: 'all 0.3s ease', display: 'flex', alignItems: 'center', gap: '10px', fontFamily: 'Inter, sans-serif' }}
        >
          {loading ? '⚙️ Mapping your career path...' : '🗺️ Map My Career'}
        </button>
      </div>

      {/* Roadmap Result */}
      {roadmap && (
        <div>
          {/* Title Banner */}
          <div style={{ background: roadmap.color + '12', border: '2px solid ' + roadmap.color + '30', borderRadius: '20px', padding: '24px', marginBottom: '24px', opacity: visible ? 1 : 0, transform: visible ? 'scale(1)' : 'scale(0.97)', transition: 'all 0.5s ease' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '8px' }}>
              <span style={{ fontSize: '2.2rem' }}>{roadmap.icon}</span>
              <div>
                <p style={{ color: '#6b7280', fontSize: '0.82rem', margin: '0 0 4px' }}>Your Career Pathway</p>
                <h3 style={{ fontFamily: 'Playfair Display,serif', fontSize: '1.3rem', fontWeight: 800, color: roadmap.color, margin: 0 }}>{roadmap.title}</h3>
              </div>
            </div>
            <p style={{ color: '#4a5568', fontSize: '0.9rem', lineHeight: 1.7, margin: 0 }}>
              Based on your dream, we have mapped a complete learning and career pathway. Follow the steps below -- they are ordered from beginner to advanced.
            </p>
          </div>

          {/* Two-column grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '24px' }}>
            {/* Skills */}
            <div>
              <h3 style={{ fontWeight: 700, color: '#1b4332', marginBottom: '18px', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                📚 Skills Roadmap
                <span style={{ background: 'rgba(82,183,136,0.1)', color: '#2d6a4f', padding: '2px 10px', borderRadius: '50px', fontSize: '0.75rem' }}>{roadmap.skills.length} steps</span>
              </h3>
              {roadmap.skills.map((step, i) => (
                <TimelineStep key={i} step={step} index={i} visible={visible} />
              ))}
            </div>

            {/* Badges + Jobs */}
            <div>
              {/* Badges */}
              <div style={{ background: 'white', borderRadius: '18px', padding: '22px', border: '1px solid rgba(82,183,136,0.15)', marginBottom: '20px', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.5s ease 0.3s' }}>
                <h3 style={{ fontWeight: 700, color: '#1b4332', marginBottom: '14px', fontSize: '0.95rem' }}>🏅 Badges to Earn</h3>
                {roadmap.badges.map(badge => (
                  <div key={badge.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', background: badge.color + '10', border: '1.5px solid ' + badge.color + '30', borderRadius: '10px', padding: '10px 14px', marginBottom: '8px' }}>
                    <span style={{ fontSize: '1.3rem' }}>{badge.icon}</span>
                    <div>
                      <p style={{ fontWeight: 700, color: badge.color, fontSize: '0.85rem', margin: 0 }}>{badge.label}</p>
                      <p style={{ color: '#9ca3af', fontSize: '0.72rem', margin: 0 }}>Complete courses to unlock</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Matching Jobs */}
              <h3 style={{ fontWeight: 700, color: '#1b4332', marginBottom: '14px', fontSize: '0.95rem' }}>💼 Matching Job Openings</h3>
              {roadmap.matchingJobs.map((job, i) => (
                <MiniJobCard key={job.id} job={job} visible={visible} delay={0.4 + i * 0.1} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Main Profile Page ────────────────────────────────────── */
export default function ProfilePage() {
  const { profile } = useApp();

  const roleColors  = { Agribusiness_Employer: '#2d6a4f', Job_Seeker: '#40916c', Field_Evangelist: '#52b788' };
  const roleLabels  = { Agribusiness_Employer: 'Agribusiness Employer', Job_Seeker: 'Job Seeker', Field_Evangelist: 'Field Evangelist' };
  const roleIcons   = { Agribusiness_Employer: '🌾', Job_Seeker: '👨‍🌾', Field_Evangelist: '📡' };

  return (
    <div style={{ minHeight: '100vh', background: '#f0faf4', paddingTop: '80px' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg,#1b4332,#2d6a4f)', padding: '60px 24px 40px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', alignItems: 'flex-start', gap: '28px', flexWrap: 'wrap' }}>
          <div style={{ width: '96px', height: '96px', borderRadius: '50%', background: 'linear-gradient(135deg,#52b788,#74c69d)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', fontWeight: 800, color: '#1b4332', border: '4px solid rgba(255,255,255,0.3)', flexShrink: 0 }}>
            {profile.name.charAt(0)}
          </div>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 800, color: 'white', marginBottom: '10px' }}>
              {profile.name}
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px', flexWrap: 'wrap' }}>
              <span style={{ background: roleColors[profile.role] + '40', border: '1.5px solid ' + roleColors[profile.role], color: '#b7e4c7', padding: '4px 14px', borderRadius: '50px', fontSize: '0.85rem', fontWeight: 700 }}>
                {roleIcons[profile.role]} {roleLabels[profile.role]}
              </span>
              <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.88rem' }}>📍 {profile.location}</span>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.7, maxWidth: '600px', margin: 0 }}>{profile.bio}</p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '20px', marginBottom: '32px' }}>

          {/* Skills */}
          <div style={{ background: 'white', borderRadius: '20px', padding: '26px', border: '1px solid rgba(82,183,136,0.15)' }}>
            <h3 style={{ fontWeight: 700, color: '#1b4332', marginBottom: '14px', fontSize: '0.95rem' }}>🌱 Skills</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {profile.skills.map(s => (
                <span key={s} style={{ background: 'rgba(82,183,136,0.1)', color: '#2d6a4f', padding: '5px 14px', borderRadius: '50px', fontSize: '0.8rem', fontWeight: 600 }}>{s}</span>
              ))}
            </div>
          </div>

          {/* Badges */}
          <div style={{ background: 'white', borderRadius: '20px', padding: '26px', border: '1px solid rgba(82,183,136,0.15)' }}>
            <h3 style={{ fontWeight: 700, color: '#1b4332', marginBottom: '14px', fontSize: '0.95rem' }}>🏅 Earned Badges</h3>
            {profile.badges.length === 0 ? (
              <div style={{ textAlign: 'center', color: '#9ca3af', padding: '16px 0' }}>
                <div style={{ fontSize: '2rem', marginBottom: '8px' }}>🔒</div>
                <p style={{ fontSize: '0.82rem', margin: 0 }}>No badges yet. Complete courses in The Kilombo to earn them!</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {profile.badges.map(badge => (
                  <div key={badge.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', background: badge.color + '12', borderRadius: '10px', padding: '10px 14px', border: '1.5px solid ' + badge.color + '30' }}>
                    <span style={{ fontSize: '1.2rem' }}>{badge.icon}</span>
                    <span style={{ fontWeight: 700, color: badge.color, fontSize: '0.85rem', flex: 1 }}>{badge.label}</span>
                    <span style={{ fontSize: '0.7rem', color: '#9ca3af' }}>Earned</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Certificates */}
          <div style={{ background: 'white', borderRadius: '20px', padding: '26px', border: '1px solid rgba(82,183,136,0.15)' }}>
            <h3 style={{ fontWeight: 700, color: '#1b4332', marginBottom: '14px', fontSize: '0.95rem' }}>📜 Certificates</h3>
            {profile.certificates.length === 0 ? (
              <div style={{ textAlign: 'center', color: '#9ca3af', padding: '16px 0' }}>
                <div style={{ fontSize: '2rem', marginBottom: '8px' }}>📋</div>
                <p style={{ fontSize: '0.82rem', margin: 0 }}>Upload certificates after completing agri-training courses.</p>
              </div>
            ) : (
              profile.certificates.map((cert, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 0', borderBottom: '1px solid #f0f0f0' }}>
                  <span>📜</span>
                  <span style={{ fontWeight: 600, color: '#374151', fontSize: '0.9rem' }}>{cert}</span>
                </div>
              ))
            )}
          </div>
        </div>

        <DreamToRoleMapper />
      </div>
    </div>
  );
}
