/* AdminPanel — login modal + right-drawer content management.
   Login: admin / renaissance2026
   No IIFE — defined at module level so window.AdminWrapper is always set. */

/* ── shared styles ────────────────────────────────────────────────────── */
const rpAdminStyles = {
  panel: { position:'fixed', top:0, right:0, bottom:0, width:'clamp(320px,28vw,400px)', background:'#0f0d0a', borderLeft:'1px solid rgba(240,180,40,.18)', boxShadow:'-18px 0 60px rgba(0,0,0,.55)', display:'flex', flexDirection:'column', zIndex:200, fontFamily:"'Hanken Grotesk','Helvetica Neue',Arial,sans-serif" },
  head: { padding:'18px 20px 14px', borderBottom:'1px solid rgba(240,180,40,.12)', display:'flex', alignItems:'center', justifyContent:'space-between', flexShrink:0 },
  sectionWrap: { padding:'20px 20px 0' },
  sectionTitle: { color:'rgba(240,180,40,.85)', fontSize:'10px', fontWeight:700, letterSpacing:'.22em', textTransform:'uppercase', margin:'0 0 14px', paddingBottom:'8px', borderBottom:'1px solid rgba(240,180,40,.10)' },
  label: { display:'block', color:'rgba(245,241,232,.5)', fontSize:'11px', fontWeight:500, letterSpacing:'.06em', textTransform:'uppercase', marginBottom:'5px' },
  input: { width:'100%', background:'rgba(255,255,255,.07)', border:'1px solid rgba(255,255,255,.14)', borderRadius:'4px', padding:'9px 12px', color:'#f5f1e8', fontSize:'13px', fontFamily:"inherit", outline:'none', boxSizing:'border-box', marginBottom:'14px' },
  btnGold: { width:'100%', padding:'12px', background:'#f0b428', color:'#1a1208', border:'none', borderRadius:'4px', fontFamily:"'Hanken Grotesk','Helvetica Neue',Arial,sans-serif", fontWeight:700, fontSize:'12px', letterSpacing:'.12em', textTransform:'uppercase', cursor:'pointer', marginTop:'2px' },
  btnSmall: { padding:'6px 12px', background:'transparent', color:'rgba(245,241,232,.55)', border:'1px solid rgba(255,255,255,.15)', borderRadius:'4px', fontFamily:"'Hanken Grotesk','Helvetica Neue',Arial,sans-serif", fontWeight:600, fontSize:'11px', letterSpacing:'.08em', textTransform:'uppercase', cursor:'pointer' },
  uploadBtn: { display:'inline-flex', alignItems:'center', gap:'8px', padding:'9px 14px', background:'rgba(240,180,40,.10)', border:'1px solid rgba(240,180,40,.35)', borderRadius:'4px', color:'rgba(240,180,40,.9)', fontFamily:"'Hanken Grotesk','Helvetica Neue',Arial,sans-serif", fontWeight:600, fontSize:'11px', letterSpacing:'.1em', textTransform:'uppercase', cursor:'pointer', marginBottom:'10px' },
  textarea: { width:'100%', background:'rgba(255,255,255,.07)', border:'1px solid rgba(255,255,255,.14)', borderRadius:'4px', padding:'9px 12px', color:'#f5f1e8', fontSize:'13px', fontFamily:"inherit", outline:'none', boxSizing:'border-box', marginBottom:'14px', resize:'vertical', minHeight:'90px' },
  savedTag: { display:'inline-flex', alignItems:'center', gap:'5px', padding:'4px 10px', background:'rgba(80,180,80,.15)', border:'1px solid rgba(80,180,80,.3)', borderRadius:'99px', color:'rgba(80,220,80,.9)', fontSize:'11px', fontWeight:600 },
  note: { color:'rgba(245,241,232,.28)', fontSize:'11px', lineHeight:1.5, margin:'10px 0 0' },
  divider: { height:'1px', background:'rgba(255,255,255,.06)', margin:'16px 0' },
};

/* ── saved badge ────────────────────────────────────────────────────────── */
function RPSavedBadge({ show }) {
  if (!show) return null;
  return (
    <span style={rpAdminStyles.savedTag}>
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 12l5 5L19 7"/></svg>
      Saved
    </span>
  );
}

/* ── UploadIcon ────────────────────────────────────────────────────────── */
function RPUploadIcon() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M5 21h14"/></svg>;
}

/* ── Event Info ─────────────────────────────────────────────────────────── */
function RPEventSection({ onSave }) {
  const { useState } = React;
  const store = window.RPStore;
  const [eyebrow,    setEyebrow]    = useState(store ? store.get('eyebrow')      : '');
  const [title1,     setTitle1]     = useState(store ? store.get('heroTitle1')   : '');
  const [title2,     setTitle2]     = useState(store ? store.get('heroTitle2')   : '');
  const [subtitle,   setSubtitle]   = useState(store ? store.get('heroSubtitle') : '');
  const [dates,      setDates]      = useState(store ? store.get('heroDates')    : '');
  const [saved, setSaved] = useState(false);

  const save = () => {
    if (!store) return;
    store.setMany({ eyebrow, heroTitle1: title1, heroTitle2: title2, heroSubtitle: subtitle, heroDates: dates });
    setSaved(true);
    onSave && onSave();
    setTimeout(() => setSaved(false), 2500);
  };

  const S = rpAdminStyles;
  return (
    <div style={S.sectionWrap}>
      <p style={S.sectionTitle}>Event Info</p>
      <label style={S.label}>Eyebrow line</label>
      <input style={S.input} value={eyebrow} onChange={e => setEyebrow(e.target.value)} />
      <label style={S.label}>Headline — line 1</label>
      <input style={S.input} value={title1} onChange={e => setTitle1(e.target.value)} />
      <label style={S.label}>Headline — line 2 (italic)</label>
      <input style={S.input} value={title2} onChange={e => setTitle2(e.target.value)} />
      <label style={S.label}>Subtitle</label>
      <input style={S.input} value={subtitle} onChange={e => setSubtitle(e.target.value)} />
      <label style={S.label}>Dates</label>
      <input style={S.input} value={dates} onChange={e => setDates(e.target.value)} />
      <button style={S.btnGold} onClick={save}>Save Event Info</button>
      <div style={{ marginTop:'10px' }}><RPSavedBadge show={saved} /></div>
    </div>
  );
}

/* ── Hero Video ─────────────────────────────────────────────────────────── */
function RPMediaSection({ onSave }) {
  const { useState, useRef } = React;
  const store = window.RPStore;
  const [url, setUrl] = useState(store ? store.get('heroVideoUrl') : '');
  const [saved, setSaved] = useState(false);
  const fileRef = useRef();

  const save = (u) => {
    const v = u !== undefined ? u : url;
    if (store) store.set('heroVideoUrl', v);
    setUrl(v);
    setSaved(true);
    onSave && onSave();
    setTimeout(() => setSaved(false), 2500);
  };

  const onFile = (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    save(URL.createObjectURL(f));
    e.target.value = '';
  };

  const S = rpAdminStyles;
  return (
    <div style={S.sectionWrap}>
      <p style={S.sectionTitle}>Hero Background Video</p>
      <label style={S.label}>Video URL or storage path</label>
      <input style={S.input} value={url} onChange={e => setUrl(e.target.value)} placeholder="Party2026/Video/highlight.mp4" />
      <div style={{ display:'flex', gap:'10px', marginBottom:'12px' }}>
        <button style={S.uploadBtn} onClick={() => fileRef.current && fileRef.current.click()}>
          <RPUploadIcon /> Upload file
        </button>
        <input ref={fileRef} type="file" accept="video/*" style={{ display:'none' }} onChange={onFile} />
      </div>
      <button style={S.btnGold} onClick={() => save()}>Apply Video</button>
      <div style={{ marginTop:'10px' }}><RPSavedBadge show={saved} /></div>
      <p style={S.note}>⚠ File uploads are session-only. Use a CDN path for permanent storage.</p>
    </div>
  );
}

/* ── Gallery ──────────────────────────────────────────────────────────── */
function RPGallerySection({ onSave }) {
  const { useState, useRef } = React;
  const store = window.RPStore;
  const DAYS = ['Day 1', 'Day 2', 'Day 3'];
  const [counts, setCounts] = useState(() => DAYS.map(d => store ? store.getPhotos(d).length : 0));
  const [saved, setSaved] = useState(null);
  const refs = [useRef(), useRef(), useRef()];

  const upload = (day, i) => (e) => {
    const files = e.target.files ? [...e.target.files] : [];
    if (!files.length || !store) return;
    store.addPhotos(day, files.map(f => URL.createObjectURL(f)));
    const nc = [...counts];
    nc[i] = store.getPhotos(day).length;
    setCounts(nc);
    setSaved(day);
    onSave && onSave();
    setTimeout(() => setSaved(null), 2500);
    e.target.value = '';
  };

  const clear = (day, i) => {
    if (!store) return;
    store.clearPhotos(day);
    const nc = [...counts];
    nc[i] = 0;
    setCounts(nc);
    onSave && onSave();
  };

  const S = rpAdminStyles;
  return (
    <div style={S.sectionWrap}>
      <p style={S.sectionTitle}>Gallery Photos</p>
      {DAYS.map((day, i) => (
        <div key={day} style={{ marginBottom:'14px', padding:'12px', background:'rgba(255,255,255,.04)', borderRadius:'6px', border:'1px solid rgba(255,255,255,.08)' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'8px' }}>
            <span style={{ color:'#f5f1e8', fontSize:'13px', fontWeight:600 }}>{day}</span>
            <div style={{ display:'flex', gap:'8px', alignItems:'center' }}>
              <span style={{ color:'rgba(240,180,40,.75)', fontSize:'11px' }}>{counts[i]} photo{counts[i] !== 1 ? 's' : ''}</span>
              {counts[i] > 0 && <button onClick={() => clear(day, i)} style={{ ...S.btnSmall, fontSize:'10px', padding:'3px 8px' }}>Clear</button>}
            </div>
          </div>
          <button style={S.uploadBtn} onClick={() => refs[i].current && refs[i].current.click()}>
            <RPUploadIcon /> Add photos
          </button>
          <input ref={refs[i]} type="file" accept="image/*" multiple style={{ display:'none' }} onChange={upload(day, i)} />
          {saved === day && <RPSavedBadge show={true} />}
        </div>
      ))}
      <p style={S.note}>Photos visible this session. For permanent storage, upload to Party2026/ folder.</p>
    </div>
  );
}

/* ── GM Message ──────────────────────────────────────────────────────── */
function RPGMSection({ onSave }) {
  const { useState, useRef } = React;
  const store = window.RPStore;
  const [name,     setName]     = useState(store ? store.get('gmName')       : '');
  const [role,     setRole]     = useState(store ? store.get('gmRole')       : '');
  const [msg,      setMsg]      = useState(store ? store.get('gmMessage')    : '');
  const [portrait, setPortrait] = useState(store ? store.get('gmPortraitUrl') : '');
  const [saved, setSaved] = useState(false);
  const fileRef = useRef();

  const save = () => {
    if (!store) return;
    store.setMany({ gmName: name, gmRole: role, gmMessage: msg, gmPortraitUrl: portrait });
    setSaved(true);
    onSave && onSave();
    setTimeout(() => setSaved(false), 2500);
  };

  const onFile = (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    setPortrait(URL.createObjectURL(f));
    e.target.value = '';
  };

  const S = rpAdminStyles;
  return (
    <div style={S.sectionWrap}>
      <p style={S.sectionTitle}>GM Message</p>
      <label style={S.label}>Name</label>
      <input style={S.input} value={name} onChange={e => setName(e.target.value)} />
      <label style={S.label}>Role / Title</label>
      <input style={S.input} value={role} onChange={e => setRole(e.target.value)} />
      <label style={S.label}>Message text</label>
      <textarea style={S.textarea} value={msg} onChange={e => setMsg(e.target.value)} />
      <label style={S.label}>Portrait photo</label>
      <div style={{ display:'flex', alignItems:'center', gap:'12px', marginBottom:'14px' }}>
        <button style={S.uploadBtn} onClick={() => fileRef.current && fileRef.current.click()}><RPUploadIcon /> Upload portrait</button>
        {portrait && <img src={portrait} alt="" style={{ width:'44px', height:'44px', objectFit:'cover', borderRadius:'4px', border:'1px solid rgba(240,180,40,.4)' }} />}
        <input ref={fileRef} type="file" accept="image/*" style={{ display:'none' }} onChange={onFile} />
      </div>
      <button style={S.btnGold} onClick={save}>Save GM Info</button>
      <div style={{ marginTop:'10px' }}><RPSavedBadge show={saved} /></div>
    </div>
  );
}

/* ── Panel drawer ─────────────────────────────────────────────────────── */
function RPPanelDrawer({ onLogout, onContentUpdate }) {
  const { useState } = React;
  const [tab, setTab] = useState('event');
  const S = rpAdminStyles;
  const tabs = [['event','Event'],['media','Video'],['gallery','Gallery'],['gm','GM']];
  const tabBtn = (k, l) => (
    <button key={k} onClick={() => setTab(k)} style={{
      padding:'8px 13px', background: tab === k ? 'rgba(240,180,40,.14)' : 'transparent',
      color: tab === k ? 'rgba(240,180,40,.95)' : 'rgba(245,241,232,.45)',
      border:'none', borderRadius:'4px',
      fontFamily:"'Hanken Grotesk','Helvetica Neue',Arial,sans-serif",
      fontWeight:600, fontSize:'11px', letterSpacing:'.1em', textTransform:'uppercase', cursor:'pointer',
    }}>{l}</button>
  );
  return (
    <div style={{ ...S.panel, animation:'rp-admin-in .3s cubic-bezier(.16,1,.3,1)' }}>
      <style>{`@keyframes rp-admin-in{from{transform:translateX(100%)}to{transform:translateX(0)}}`}</style>
      <div style={S.head}>
        <span style={{ color:'#f5f1e8', fontWeight:700, fontSize:'13px', letterSpacing:'.08em', textTransform:'uppercase' }}>⚙ Admin Panel</span>
        <button onClick={onLogout} style={{ ...S.btnSmall, fontSize:'10px' }}>Logout</button>
      </div>
      <div style={{ display:'flex', gap:'4px', padding:'10px 14px 8px', borderBottom:'1px solid rgba(255,255,255,.06)', flexShrink:0, flexWrap:'wrap' }}>
        {tabs.map(([k,l]) => tabBtn(k, l))}
      </div>
      <div style={{ flex:1, overflowY:'auto', paddingBottom:'40px' }}>
        {tab === 'event'   && <RPEventSection   onSave={onContentUpdate} />}
        {tab === 'media'   && <RPMediaSection   onSave={onContentUpdate} />}
        {tab === 'gallery' && <RPGallerySection onSave={onContentUpdate} />}
        {tab === 'gm'      && <RPGMSection      onSave={onContentUpdate} />}
      </div>
    </div>
  );
}

/* ── Login modal ─────────────────────────────────────────────────────── */
function RPLoginModal({ onLogin, onClose }) {
  const { useState } = React;
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error,    setError]    = useState('');

  const tryLogin = () => {
    const store = window.RPStore;
    const ok = store ? store.login(username, password)
                     : (username === 'admin' && password === 'renaissance2026');
    if (ok) {
      onLogin();
    } else {
      setError('Invalid username or password');
      setTimeout(() => setError(''), 2500);
    }
  };

  const onKey = (e) => { if (e.key === 'Enter') tryLogin(); };

  const inp = {
    display:'block', width:'100%', boxSizing:'border-box',
    padding:'11px 13px', marginBottom:'14px',
    background:'#faf6f0', color:'#1a1208',
    border:'1px solid #e0d8cc', borderRadius:'5px',
    fontFamily:"'Hanken Grotesk','Helvetica Neue',Arial,sans-serif",
    fontSize:'14px', outline:'none',
  };

  return (
    <div
      onClick={onClose}
      style={{ position:'fixed', inset:0, zIndex:210, display:'flex', alignItems:'center', justifyContent:'center', background:'rgba(10,8,4,.75)', backdropFilter:'blur(14px)' }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{ width:'clamp(300px,90vw,380px)', background:'#fff', borderRadius:'10px', padding:'38px 32px', boxShadow:'0 24px 70px rgba(0,0,0,.45)', fontFamily:"'Hanken Grotesk','Helvetica Neue',Arial,sans-serif" }}
      >
        <img src="../../assets/logo/renaissance-logo-black.png" alt="Renaissance Phuket" style={{ height:'26px', marginBottom:'28px', display:'block' }} />
        <h2 style={{ margin:'0 0 4px', fontSize:'18px', fontWeight:700, color:'#1a1208' }}>Admin Login</h2>
        <p style={{ margin:'0 0 24px', fontSize:'13px', color:'#9a8070' }}>Renaissance Owner Outing 2026</p>

        <label style={{ display:'block', color:'#9a8070', fontSize:'11px', fontWeight:600, letterSpacing:'.08em', textTransform:'uppercase', marginBottom:'6px' }}>Username</label>
        <input style={inp} value={username} onChange={e => setUsername(e.target.value)} onKeyDown={onKey} autoFocus />

        <label style={{ display:'block', color:'#9a8070', fontSize:'11px', fontWeight:600, letterSpacing:'.08em', textTransform:'uppercase', marginBottom:'6px' }}>Password</label>
        <input style={inp} type="password" value={password} onChange={e => setPassword(e.target.value)} onKeyDown={onKey} />

        {error && <p style={{ color:'#c0392b', fontSize:'12px', margin:'-4px 0 14px' }}>{error}</p>}

        <button
          onClick={tryLogin}
          style={{ display:'block', width:'100%', padding:'13px', background:'#f0b428', color:'#1a1208', border:'none', borderRadius:'5px', fontFamily:"inherit", fontWeight:700, fontSize:'13px', letterSpacing:'.1em', textTransform:'uppercase', cursor:'pointer', marginBottom:'10px' }}
        >
          Sign In
        </button>
        <button
          onClick={onClose}
          style={{ display:'block', width:'100%', padding:'11px', background:'transparent', color:'#9a8070', border:'1px solid #e0d8cc', borderRadius:'5px', fontFamily:"inherit", fontWeight:600, fontSize:'12px', cursor:'pointer' }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

/* ── AdminWrapper (exported) ──────────────────────────────────────────── */
function AdminWrapper({ onContentUpdate }) {
  const { useState } = React;
  const store = window.RPStore;
  // Read from sessionStorage on every mount — survives reload
  const [authed]    = useState(() => store ? store.isAuthed() : false);
  const [showLogin, setShowLogin] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);

  // Login → page reloads → comes back in admin mode (sessionStorage persists)
  const handleLogin  = () => { window.location.reload(); };
  // Logout → clear sessionStorage → reload → comes back as guest
  const handleLogout = () => { if (store) store.logout(); window.location.reload(); };

  return (
    <>
      {/* ── ADMIN STATUS BAR (shown when logged in) ── */}
      {authed && (
        <div style={{
          position:'fixed', top:0, left:0, right:0, zIndex:195, height:'46px',
          display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 20px',
          background:'rgba(15,12,8,.95)', backdropFilter:'blur(14px)',
          borderBottom:'1px solid rgba(240,180,40,.28)',
          fontFamily:"'Hanken Grotesk','Helvetica Neue',Arial,sans-serif",
        }}>
          <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
            <span style={{ width:'8px', height:'8px', borderRadius:'50%', background:'#f0b428', boxShadow:'0 0 8px #f0b428', flexShrink:0 }} />
            <span style={{ color:'rgba(240,180,40,.95)', fontSize:'11px', fontWeight:700, letterSpacing:'.22em', textTransform:'uppercase' }}>Admin Mode</span>
            <span style={{ color:'rgba(255,255,255,.28)', fontSize:'11px' }}>· Renaissance Phuket 2026</span>
          </div>
          <div style={{ display:'flex', gap:'8px', alignItems:'center' }}>
            <button onClick={() => setPanelOpen(p => !p)} style={{
              padding:'6px 15px', cursor:'pointer', borderRadius:'4px', fontFamily:'inherit',
              fontWeight:600, fontSize:'11px', letterSpacing:'.1em', textTransform:'uppercase',
              background: panelOpen ? 'rgba(240,180,40,.2)' : 'rgba(255,255,255,.07)',
              border:'1px solid rgba(240,180,40,.4)', color:'rgba(240,180,40,.95)',
            }}>
              {panelOpen ? '✕ Close Panel' : '⚙️ Edit Content'}
            </button>
            <button onClick={handleLogout} style={{
              padding:'6px 15px', cursor:'pointer', borderRadius:'4px', fontFamily:'inherit',
              fontWeight:600, fontSize:'11px', letterSpacing:'.1em', textTransform:'uppercase',
              background:'transparent', border:'1px solid rgba(255,255,255,.2)', color:'rgba(255,255,255,.65)',
            }}>
              Logout
            </button>
          </div>
        </div>
      )}

      {/* ── LOGIN BUTTON (shown when not logged in) ── */}
      {!authed && (
        <button onClick={() => setShowLogin(true)} style={{
          position:'fixed', top:'14px', left:'14px', zIndex:190,
          display:'flex', alignItems:'center', gap:'7px', padding:'8px 14px', borderRadius:'99px',
          background:'rgba(0,0,0,.55)', border:'1px solid rgba(255,255,255,.22)',
          color:'rgba(255,255,255,.82)', cursor:'pointer', backdropFilter:'blur(12px)',
          fontFamily:"'Hanken Grotesk','Helvetica Neue',Arial,sans-serif",
          fontWeight:600, fontSize:'11px', letterSpacing:'.12em', textTransform:'uppercase',
        }}>
          🔒 Admin Login
        </button>
      )}

      {showLogin && <RPLoginModal onLogin={handleLogin} onClose={() => setShowLogin(false)} />}
      {authed && panelOpen && <RPPanelDrawer onLogout={handleLogout} onContentUpdate={onContentUpdate} />}
    </>
  );
}

window.AdminWrapper = AdminWrapper;
