/* ThankYou — full-bleed closing banner over a fillable team-photo background,
   with the gold lockup, a serif sign-off, and the footer. */
function ThankYou() {
  const DS = window.RenaissancePhuketRecapDesignSystem_dc2f2f || {};
  const { Eyebrow } = DS;
  const D = window.RPData.event;

  return (
    <section data-screen-label="Thank You" style={{ position: 'relative', minHeight: '100svh', display: 'flex', flexDirection: 'column', overflow: 'hidden', background: 'linear-gradient(180deg,#0e1218,#0b0d12)' }}>
      <image-slot
        id="thankyou-bg"
        shape="rect"
        placeholder="Add the team photo"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      ></image-slot>
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(8,9,13,.55), rgba(8,9,13,.82))' }} />

      <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 'var(--gutter)' }}>
        <img src="./assets/logo/renaissance-logo-gold.png" alt="Renaissance Phuket" style={{ width: 'clamp(180px,22vw,260px)', height: 'auto', marginBottom: '40px' }} />
        {Eyebrow && <Eyebrow align="center">{D.dates}</Eyebrow>}
        <h2 style={{ margin: '22px 0 0', fontFamily: 'var(--font-display)', fontWeight: 'var(--fw-semibold)', fontSize: 'var(--fs-display-xl)', lineHeight: 'var(--lh-tight)', letterSpacing: 'var(--ls-display)', color: 'var(--text-primary)' }}>
          Thank You
        </h2>
        <p style={{ margin: '18px 0 0', maxWidth: '520px', fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 'clamp(1.2rem,2.2vw,1.6rem)', color: 'var(--text-accent)' }}>
          Until we gather again.
        </p>
      </div>

      {/* footer */}
      <footer style={{ position: 'relative', borderTop: '1px solid var(--border-hairline)', padding: '26px var(--gutter)', display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(8,9,13,.5)', backdropFilter: 'blur(8px)' }}>
        <span style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--fs-caption)', color: 'var(--text-muted)', letterSpacing: '.02em' }}>
          {D.name} {D.year} · Renaissance Phuket Resort &amp; Spa
        </span>
        <span style={{ display: 'flex', gap: '22px' }}>
          {['Photos', 'Highlight Film', 'Contact'].map((l) => (
            <span key={l} style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--fs-caption)', letterSpacing: 'var(--ls-label)', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>{l}</span>
          ))}
        </span>
      </footer>
    </section>
  );
}
window.ThankYou = ThankYou;
