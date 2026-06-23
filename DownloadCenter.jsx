/* DownloadCenter — two large CTAs: the full photo archive and the highlight
   film. Real hrefs are wired to the storage zip / video on deploy. */
function DownloadCenter() {
  const { useState } = React;
  const DS = window.RenaissancePhuketRecapDesignSystem_dc2f2f || {};
  const { Eyebrow, Button } = DS;
  const Icons = window.RPIcons;

  function Card({ icon, title, meta, cta }) {
    const [hover, setHover] = useState(false);
    return (
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          flex: '1 1 320px', position: 'relative', padding: 'clamp(28px,4vw,46px)',
          background: 'var(--surface-card)', borderRadius: 'var(--radius-md)',
          border: '1px solid ' + (hover ? 'var(--border-gold)' : 'var(--border-subtle)'),
          boxShadow: hover ? 'var(--shadow-lg)' : 'var(--shadow-md)',
          transform: hover ? 'translateY(-4px)' : 'none',
          transition: 'all var(--dur-slow) var(--ease-out)',
          display: 'flex', flexDirection: 'column', gap: '22px',
        }}
      >
        <div style={{
          width: '56px', height: '56px', borderRadius: 'var(--radius-sm)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'var(--accent-soft)', border: '1px solid var(--border-gold)', color: 'var(--text-accent)',
        }}>
          {icon}
        </div>
        <div>
          <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 'var(--fw-semibold)', fontSize: 'var(--fs-display-sm)', color: 'var(--text-primary)' }}>{title}</h3>
          <p style={{ margin: '8px 0 0', fontFamily: 'var(--font-sans)', fontSize: 'var(--fs-body-sm)', color: 'var(--text-muted)', letterSpacing: '.02em' }}>{meta}</p>
        </div>
        {Button && <Button variant="primary" fullWidth icon={Icons && <Icons.Download width={17} height={17} />}>{cta}</Button>}
      </div>
    );
  }

  return (
    <section id="download" data-screen-label="Download Center" style={{ padding: 'var(--space-section) var(--gutter)', background: '#ffffff' }}>
      <div style={{ maxWidth: 'var(--container)', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', marginBottom: '46px' }}>
          {Eyebrow && <Eyebrow align="center">Take It With You</Eyebrow>}
          <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 'var(--fw-semibold)', fontSize: 'var(--fs-display-lg)', lineHeight: 'var(--lh-tight)', letterSpacing: 'var(--ls-display)', color: 'var(--text-primary)' }}>
            Download Center
          </h2>
        </div>
        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
          <Card icon={Icons && <Icons.Photos width={26} height={26} />} title="All Photos" meta="3 days · 240 images · 1.8 GB · ZIP" cta="Download All Photos" />
          <Card icon={Icons && <Icons.Film width={26} height={26} />} title="Highlight Film" meta="03:08 · 4K · MP4 · 620 MB" cta="Download Highlight Video" />
        </div>
      </div>
    </section>
  );
}
window.DownloadCenter = DownloadCenter;
