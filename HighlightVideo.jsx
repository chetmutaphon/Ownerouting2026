/* HighlightVideo — the cinematic centrepiece player. 16:9 stage with a gold
   play affordance and faux transport chrome; in production this hosts the
   highlight film streamed from Party2026/Video. */
function HighlightVideo() {
  const { useState } = React;
  const DS = window.RenaissancePhuketRecapDesignSystem_dc2f2f || {};
  const { Eyebrow } = DS;
  const Icons = window.RPIcons;
  const [hover, setHover] = useState(false);

  return (
    <section id="highlight" data-screen-label="Highlight Video" style={{ padding: 'var(--space-section) var(--gutter)', background: '#ffffff' }}>
      <div style={{ maxWidth: 'var(--container)', margin: '0 auto', textAlign: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', marginBottom: '40px' }}>
          {Eyebrow && <Eyebrow align="center">The Highlight Film</Eyebrow>}
          <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 'var(--fw-semibold)', fontSize: 'var(--fs-display-lg)', lineHeight: 'var(--lh-tight)', letterSpacing: 'var(--ls-display)', color: 'var(--text-primary)' }}>
            Three Days in Three Minutes
          </h2>
        </div>

        <div
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          style={{
            position: 'relative', aspectRatio: '16 / 9', borderRadius: 'var(--radius-md)', overflow: 'hidden',
            background: 'radial-gradient(130% 120% at 50% 0%, rgba(240,180,40,.10), transparent 55%), linear-gradient(160deg,#f7f2ea,#eeebe4)',
            border: '1px solid rgba(200,170,90,.3)', boxShadow: hover ? '0 18px 50px -20px rgba(200,150,40,.3)' : 'var(--shadow-md)',
            cursor: 'pointer', transition: 'box-shadow var(--dur-slow) var(--ease-out)',
          }}
        >
          <div style={{ position: 'absolute', inset: 0, boxShadow: 'inset 0 0 160px 30px rgba(0,0,0,.55)' }} />

          {/* play button */}
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{
              width: '94px', height: '94px', borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: hover ? 'var(--gold-400)' : 'rgba(245,241,232,.10)',
              border: '1px solid var(--border-gold)', color: hover ? 'var(--ink-950)' : 'var(--text-primary)',
              backdropFilter: 'blur(4px)', transform: hover ? 'scale(1.06)' : 'scale(1)',
              transition: 'all var(--dur-base) var(--ease-out)',
            }}>
              {Icons && <Icons.Play width={30} height={30} style={{ marginLeft: '4px' }} />}
            </div>
          </div>

          {/* faux transport bar */}
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '20px 24px', background: 'linear-gradient(0deg, rgba(8,9,13,.8), transparent)' }}>
            <div style={{ height: '3px', borderRadius: '2px', background: 'rgba(245,241,232,.18)', overflow: 'hidden' }}>
              <div style={{ width: '34%', height: '100%', background: 'var(--gold-400)' }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '12px', color: 'var(--text-secondary)' }}>
              <span style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--fs-caption)', fontVariantNumeric: 'tabular-nums', letterSpacing: '.04em' }}>01:02 / 03:08</span>
              {Icons && <Icons.Volume width={18} height={18} />}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
window.HighlightVideo = HighlightVideo;
