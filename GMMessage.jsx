/* GMMessage — a word from the General Manager. Portrait slot is fillable
   via admin panel (upload) or drag-and-drop. Message text live-edits from store. */
function GMMessage({ content = {} }) {
  const DS = window.RenaissancePhuketRecapDesignSystem_dc2f2f || {};
  const { Eyebrow, Divider } = DS;
  const gmName    = content.gmName       || 'The General Manager';
  const gmRole    = content.gmRole       || 'Renaissance Phuket Resort \u0026 Spa';
  const gmMsg     = content.gmMessage    || '\u201cFor three unforgettable days, you brought this resort to life. On behalf of the entire team, thank you for the laughter, the conversations, and the moments we\u2019ll carry long after the last light fades.\u201d';
  const portrait  = content.gmPortraitUrl || null;

  return (
    <section id="message" data-screen-label="GM Message" style={{ padding: 'var(--space-section) var(--gutter)', background: '#ffffff' }}>
      <div
        className="rp-gm"
        style={{ maxWidth: 'var(--container)', margin: '0 auto', display: 'grid', gridTemplateColumns: 'var(--rp-gm-cols, 0.78fr 1fr)', gap: 'clamp(32px,5vw,72px)', alignItems: 'center' }}
      >
        {/* portrait slot */}
        <div style={{ position: 'relative', width: '100%', height: 'clamp(360px, 52vh, 480px)', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-gold)', background: 'linear-gradient(160deg,#e8e4dd,#f5f0e8)' }}>
          {portrait
            ? <img src={portrait} alt={gmName} style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }} />
            : <image-slot id="gm-portrait" shape="rounded" radius="6" placeholder="Add GM portrait or video" style={{ display:'block', width:'100%', height:'100%' }}></image-slot>
          }
        </div>

        {/* message */}
        <div>
          {Eyebrow && <Eyebrow>A Note of Thanks</Eyebrow>}
          <blockquote style={{ margin: '22px 0 0', padding: 0, border: 'none', fontFamily: 'var(--font-display)', fontWeight: 'var(--fw-regular)', fontSize: 'clamp(1.6rem, 2.8vw, 2.4rem)', lineHeight: 'var(--lh-snug)', letterSpacing: 'var(--ls-tight)', color: 'var(--text-primary)' }}>
            {gmMsg}
          </blockquote>
          <div style={{ marginTop: '28px', display: 'flex', alignItems: 'center', gap: '16px' }}>
            {Divider && <Divider width="48px" ornament={false} />}
            <div>
              <div style={{ fontFamily: 'var(--font-sans)', fontWeight: 'var(--fw-semibold)', fontSize: 'var(--fs-body)', color: 'var(--text-primary)' }}>{gmName}</div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--fs-caption)', letterSpacing: 'var(--ls-label)', textTransform: 'uppercase', color: 'var(--text-muted)', marginTop: '3px' }}>{gmRole}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
window.GMMessage = GMMessage;
