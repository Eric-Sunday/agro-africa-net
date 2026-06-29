import { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';

const GAP_BADGE = { id: 'badge-gap', label: 'GAP Certified', icon: '✅', color: '#2d6a4f' };

const ROLE_COLORS = { Agribusiness_Employer: '#2d6a4f', Job_Seeker: '#40916c', Field_Evangelist: '#52b788' };
const ROLE_LABELS = { Agribusiness_Employer: 'Agribusiness Employer', Job_Seeker: 'Job Seeker', Field_Evangelist: 'Field Evangelist' };

/* ── Audio Wave ───────────────────────────────────────────── */
function AudioWave({ active }) {
  var heights = [0.4, 0.7, 1, 0.6, 0.9, 0.5, 0.8, 0.3, 0.7, 1, 0.5];
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '3px', height: '28px' }}>
      {heights.map((h, i) => (
        <div key={i} style={{ width: '4px', borderRadius: '2px', background: active ? '#52b788' : 'rgba(82,183,136,0.3)', height: active ? h * 26 + 'px' : '5px', transition: 'height 0.15s ease', animation: active ? 'wave-bar 0.6s ease-in-out ' + (i * 0.07) + 's infinite alternate' : 'none' }} />
      ))}
    </div>
  );
}

/* ── Mock Audio Player ────────────────────────────────────── */
function AudioPlayer({ duration }) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const ref = useRef(null);

  const toggle = () => {
    if (playing) {
      clearInterval(ref.current);
      setPlaying(false);
    } else {
      setPlaying(true);
      ref.current = setInterval(() => {
        setProgress(p => {
          if (p >= 100) { clearInterval(ref.current); setPlaying(false); return 0; }
          return p + (100 / (duration * 10));
        });
      }, 100);
    }
  };

  useEffect(() => function() { clearInterval(ref.current); }, []);

  var elapsed = Math.floor((progress / 100) * duration);
  var fmt = function(s) { return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#f0faf4', borderRadius: '50px', padding: '10px 16px', marginTop: '10px', border: '1.5px solid rgba(82,183,136,0.25)' }}>
      <button onClick={toggle} style={{ width: '34px', height: '34px', borderRadius: '50%', background: 'linear-gradient(135deg,#2d6a4f,#52b788)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '0.85rem', flexShrink: 0 }}>
        {playing ? '⏸' : '▶'}
      </button>
      <AudioWave active={playing} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '3px' }}>
        <div style={{ height: '4px', background: 'rgba(82,183,136,0.2)', borderRadius: '2px', overflow: 'hidden' }}>
          <div style={{ width: progress + '%', height: '100%', background: '#52b788', borderRadius: '2px', transition: 'width 0.1s linear' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#9ca3af' }}>
          <span>{fmt(elapsed)}</span>
          <span>{fmt(duration)}</span>
        </div>
      </div>
      <span style={{ fontSize: '0.75rem', color: '#6b7280', flexShrink: 0 }}>🎙 Voice Note</span>
    </div>
  );
}

/* ── Post Card ────────────────────────────────────────────── */
function PostCard({ post, onLike }) {
  var roleColor = ROLE_COLORS[post.role] || '#2d6a4f';
  return (
    <div
      style={{ background: 'white', borderRadius: '20px', padding: '22px 24px', border: '1px solid rgba(82,183,136,0.12)', transition: 'box-shadow 0.3s ease', animation: 'fadeInUp 0.5s ease both' }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 30px rgba(45,106,79,0.09)'; }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '12px' }}>
        <div style={{ width: '42px', height: '42px', borderRadius: '50%', flexShrink: 0, background: 'linear-gradient(135deg,' + roleColor + ',' + roleColor + '80)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: '1rem' }}>
          {post.author.charAt(0)}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '2px' }}>
            <span style={{ fontWeight: 700, color: '#1b4332', fontSize: '0.9rem' }}>{post.author}</span>
            <span style={{ background: roleColor + '15', color: roleColor, padding: '1px 9px', borderRadius: '50px', fontSize: '0.7rem', fontWeight: 700 }}>
              {ROLE_LABELS[post.role] || post.role}
            </span>
          </div>
          <div style={{ display: 'flex', gap: '10px', fontSize: '0.75rem', color: '#9ca3af' }}>
            <span>📍 {post.location}</span>
            <span>· {post.timestamp}</span>
          </div>
        </div>
      </div>

      {post.text && <p style={{ color: '#374151', lineHeight: 1.7, fontSize: '0.92rem', marginBottom: '10px' }}>{post.text}</p>}
      {post.type === 'audio' && post.audioDuration && <AudioPlayer duration={post.audioDuration} />}

      <div style={{ display: 'flex', gap: '18px', marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #f0f0f0' }}>
        <button onClick={() => onLike(post.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', color: '#6b7280', fontSize: '0.85rem', fontWeight: 600, transition: 'color 0.2s', fontFamily: 'Inter, sans-serif' }}
          onMouseEnter={e => { e.currentTarget.style.color = '#52b788'; }} onMouseLeave={e => { e.currentTarget.style.color = '#6b7280'; }}>
          👍 {post.likes}
        </button>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', color: '#6b7280', fontSize: '0.85rem', fontWeight: 600, fontFamily: 'Inter, sans-serif' }}>
          💬 {post.comments}
        </button>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', color: '#6b7280', fontSize: '0.85rem', fontWeight: 600, fontFamily: 'Inter, sans-serif' }}>
          🔗 Share
        </button>
      </div>
    </div>
  );
}

/* ── Audio Recorder ───────────────────────────────────────── */
function AudioRecorder({ onPost }) {
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds]     = useState(0);
  const ref = useRef(null);

  var start = function() { setRecording(true); setSeconds(0); ref.current = setInterval(function() { setSeconds(function(s) { return s + 1; }); }, 1000); };
  var stop  = function() { clearInterval(ref.current); var dur = seconds; setRecording(false); setSeconds(0); if (dur > 0) onPost(dur); };

  useEffect(function() { return function() { clearInterval(ref.current); }; }, []);

  var fmt = function(s) { return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

  return (
    <div style={{ border: recording ? '2px solid #52b788' : '2px dashed rgba(82,183,136,0.4)', borderRadius: '16px', padding: '20px', textAlign: 'center', background: recording ? 'rgba(82,183,136,0.06)' : 'rgba(82,183,136,0.02)', transition: 'all 0.3s ease' }}>
      {recording && (
        <div style={{ marginBottom: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px' }}><AudioWave active={true} /></div>
          <span style={{ fontFamily: 'monospace', fontSize: '1.4rem', fontWeight: 700, color: '#2d6a4f', display: 'block', marginBottom: '4px' }}>{fmt(seconds)}</span>
          <span style={{ fontSize: '0.75rem', color: '#9ca3af' }}>Recording in progress...</span>
        </div>
      )}
      <button
        id="record-btn"
        onClick={recording ? stop : start}
        style={{ width: '68px', height: '68px', borderRadius: '50%', background: recording ? 'linear-gradient(135deg,#ef4444,#dc2626)' : 'linear-gradient(135deg,#2d6a4f,#52b788)', border: '4px solid ' + (recording ? 'rgba(239,68,68,0.3)' : 'rgba(82,183,136,0.3)'), cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.7rem', animation: recording ? 'pulse-green 1.5s ease-in-out infinite' : 'none', transition: 'all 0.3s ease', margin: '0 auto' }}
        aria-label={recording ? 'Stop Recording' : 'Start Recording'}
      >
        {recording ? '⏹' : '🎙️'}
      </button>
      <p style={{ fontSize: '0.8rem', color: '#6b7280', marginTop: '10px', fontWeight: 600 }}>
        {recording ? 'Tap to stop recording' : '🎙️ Record Audio Note'}
      </p>
    </div>
  );
}

/* ── Create Post Form ─────────────────────────────────────── */
function CreatePostForm({ onPost }) {
  const [text, setText]  = useState('');
  const [tab, setTab]    = useState('text');

  var handleTextPost = function(e) { e.preventDefault(); if (!text.trim()) return; onPost({ type: 'text', text: text }); setText(''); };
  var handleAudio    = function(dur) { onPost({ type: 'audio', text: 'Shared a voice note', audioDuration: dur }); };

  return (
    <div style={{ background: 'white', borderRadius: '20px', padding: '22px', border: '1px solid rgba(82,183,136,0.15)', marginBottom: '22px' }}>
      <h3 style={{ fontWeight: 700, color: '#1b4332', marginBottom: '14px', fontSize: '0.95rem' }}>📝 Share with the Community</h3>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
        {[['text', '✍️ Text Post'], ['audio', '🎙️ Audio Note']].map(function(arr) {
          var key = arr[0]; var label = arr[1]; var isActive = tab === key;
          return (
            <button key={key} id={'tab-' + key} onClick={function() { setTab(key); }} style={{ padding: '7px 16px', borderRadius: '50px', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', border: '1.5px solid ' + (isActive ? '#2d6a4f' : 'rgba(82,183,136,0.25)'), background: isActive ? '#2d6a4f' : 'white', color: isActive ? 'white' : '#2d6a4f', transition: 'all 0.2s', fontFamily: 'Inter, sans-serif' }}>
              {label}
            </button>
          );
        })}
      </div>

      {tab === 'text' ? (
        <form onSubmit={handleTextPost}>
          <textarea
            placeholder="Share a tip, update, or question with the Kilombo farming community..."
            value={text}
            onChange={e => setText(e.target.value)}
            rows={3}
            style={{ width: '100%', padding: '12px 14px', borderRadius: '12px', boxSizing: 'border-box', border: '1.5px solid rgba(82,183,136,0.25)', background: '#f8faf8', fontSize: '0.92rem', resize: 'vertical', outline: 'none', fontFamily: 'Inter, sans-serif', lineHeight: 1.6, color: '#1a1a1a', transition: 'border-color 0.2s' }}
            onFocus={e => { e.target.style.borderColor = '#52b788'; }}
            onBlur={e => { e.target.style.borderColor = 'rgba(82,183,136,0.25)'; }}
          />
          <button type="submit" disabled={!text.trim()} className="btn-primary" style={{ marginTop: '10px', padding: '10px 24px', fontSize: '0.88rem', opacity: text.trim() ? 1 : 0.5, cursor: text.trim() ? 'pointer' : 'not-allowed' }}>
            Post to Kilombo
          </button>
        </form>
      ) : (
        <AudioRecorder onPost={handleAudio} />
      )}
    </div>
  );
}

/* ── Micro-Learning Sidebar ───────────────────────────────── */
function MicroLearningSidebar({ onEarnBadge, earnedBadges }) {
  const [gapClaimed, setGapClaimed]   = useState(earnedBadges.some(function(b) { return b.id === 'badge-gap'; }));
  const [showToast, setShowToast]     = useState(false);

  var handleGAP = function() {
    if (gapClaimed) return;
    onEarnBadge(GAP_BADGE);
    setGapClaimed(true);
    setShowToast(true);
    setTimeout(function() { setShowToast(false); }, 3500);
  };

  var courses = [
    { id: 'gap', icon: '✅', title: 'Good Agricultural Practices (GAP)', desc: 'Learn globally recognized standards for safe, sustainable food production.', claimed: gapClaimed, action: handleGAP, badge: 'GAP Certified' },
    { id: 'soil', icon: '🌍', title: 'Soil Health Fundamentals', desc: 'Understand soil composition, fertility management, and organic matter.', claimed: false, action: function() {}, badge: 'Soil Scientist' },
    { id: 'irrigation', icon: '💧', title: 'Smart Irrigation Techniques', desc: 'Master drip, sprinkler, and flood irrigation for water efficiency.', claimed: false, action: function() {}, badge: 'Water-Smart Farmer' },
    { id: 'postharvest', icon: '📦', title: 'Post-Harvest Handling', desc: 'Reduce losses and maximize value with proper storage and packaging.', claimed: false, action: function() {}, badge: 'Post-Harvest Pro' },
  ];

  return (
    <div>
      {/* Toast */}
      {showToast && (
        <div style={{ position: 'fixed', top: '90px', right: '24px', zIndex: 3000, background: 'linear-gradient(135deg,#1b4332,#2d6a4f)', color: 'white', borderRadius: '16px', padding: '16px 22px', boxShadow: '0 20px 50px rgba(27,67,50,0.4)', animation: 'fadeInUp 0.4s ease', maxWidth: '280px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '1.5rem' }}>🏆</span>
            <div>
              <p style={{ fontWeight: 700, marginBottom: '2px', margin: 0 }}>Badge Earned!</p>
              <p style={{ fontSize: '0.82rem', color: '#b7e4c7', margin: 0 }}>✅ GAP Certified added to your Profile</p>
            </div>
          </div>
        </div>
      )}

      {/* Courses */}
      <div style={{ background: 'white', borderRadius: '20px', padding: '22px', border: '1px solid rgba(82,183,136,0.15)', marginBottom: '18px' }}>
        <h3 style={{ fontWeight: 700, color: '#1b4332', marginBottom: '6px', fontSize: '0.95rem' }}>📚 Micro-Learning</h3>
        <p style={{ color: '#6b7280', fontSize: '0.78rem', marginBottom: '16px', lineHeight: 1.5 }}>
          Complete short courses to earn badges that appear on your profile.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {courses.map(c => (
            <div key={c.id} style={{ background: c.claimed ? 'rgba(82,183,136,0.06)' : '#f8faf8', borderRadius: '12px', padding: '14px', border: '1.5px solid ' + (c.claimed ? 'rgba(82,183,136,0.4)' : 'rgba(82,183,136,0.12)'), transition: 'all 0.3s' }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '1.3rem', flexShrink: 0 }}>{c.icon}</span>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 700, color: '#1b4332', fontSize: '0.85rem', marginBottom: '4px' }}>{c.title}</p>
                  <p style={{ color: '#6b7280', fontSize: '0.75rem', lineHeight: 1.5, marginBottom: '10px' }}>{c.desc}</p>
                  {c.claimed ? (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: 'rgba(82,183,136,0.15)', color: '#2d6a4f', padding: '3px 12px', borderRadius: '50px', fontSize: '0.75rem', fontWeight: 700 }}>
                      ✓ {c.badge} Earned!
                    </span>
                  ) : (
                    <button id={'course-' + c.id} onClick={c.action} style={{ background: 'linear-gradient(135deg,#2d6a4f,#52b788)', color: 'white', border: 'none', borderRadius: '8px', padding: '7px 14px', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', fontFamily: 'Inter, sans-serif', transition: 'all 0.2s' }}
                      onMouseEnter={e => { e.target.style.transform = 'translateY(-1px)'; }} onMouseLeave={e => { e.target.style.transform = 'translateY(0)'; }}>
                      Unlock → {c.badge}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div style={{ background: 'linear-gradient(135deg,#1b4332,#2d6a4f)', borderRadius: '20px', padding: '22px' }}>
        <h3 style={{ fontWeight: 700, color: 'white', marginBottom: '14px', fontSize: '0.9rem' }}>🌍 Kilombo Community</h3>
        {[['Active Farmers', '12,480+'], ['Posts Today', '347'], ['Countries', '18'], ['Courses', '210+']].map(function(arr) {
          return (
            <div key={arr[0]} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.82rem' }}>{arr[0]}</span>
              <span style={{ color: '#74c69d', fontWeight: 700, fontSize: '0.9rem' }}>{arr[1]}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── Kilombo Page ─────────────────────────────────────────── */
export default function KilomboPage() {
  const { posts, addPost, likePost, earnBadge, badges } = useApp();

  return (
    <div style={{ minHeight: '100vh', background: '#f0faf4', paddingTop: '80px' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg,#1b4332,#2d6a4f)', padding: '60px 24px 40px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ color: '#74c69d', fontSize: '0.82rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '10px' }}>🌍 Community Forum</div>
          <h1 style={{ fontFamily: 'Playfair Display,serif', fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 800, color: 'white', marginBottom: '10px' }}>The Kilombo</h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem', maxWidth: '580px', lineHeight: 1.7, margin: 0 }}>
            A gathering space for Africa's farming community. Share knowledge, voice notes, job tips, and farming wisdom.
            "Kilombo" means a gathering of people in strength.
          </p>
        </div>
      </div>

      {/* Feed + Sidebar */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '36px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr minmax(280px,320px)', gap: '24px' }}>
          <div>
            <CreatePostForm onPost={addPost} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {posts.map(post => <PostCard key={post.id} post={post} onLike={likePost} />)}
            </div>
          </div>
          <div style={{ position: 'sticky', top: '95px', height: 'fit-content' }}>
            <MicroLearningSidebar onEarnBadge={earnBadge} earnedBadges={badges} />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: 1fr minmax"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
