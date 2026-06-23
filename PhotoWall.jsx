/* PhotoWall — three infinite marquee rows (left / right / left) of event
   stills. Hover lifts + zooms a tile and reveals its caption; click opens the
   lightbox. Marquee keyframes (rp-marquee-l / rp-marquee-r) live in index.html. */
function PhotoWall({ onOpen }) {
  const { useState } = React;
  const photos = window.RPData.photos;
  // three overlapping selections so each row feels distinct
  const rows = [
    photos.filter((_, i) => i % 3 === 0),
    photos.filter((_, i) => i % 3 === 1),
    photos.filter((_, i) => i % 3 === 2),
  ];
  const dirs = ['l', 'r', 'l'];
  const widths = [300, 360, 264, 320, 280, 348];

  function Tile({ p, w }) {
    const [hover, setHover] = useState(false);
    const gi = photos.indexOf(p);
    return (
      <button
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onClick={() => onOpen && onOpen(gi)}
        style={{
          position: 'relative', flex: 'none', width: w + 'px', height: '230px',
          border: 'none', padding: 0, cursor: 'pointer', overflow: 'hidden',
          borderRadius: 'var(--radius-sm)', background: p.grad,
          outline: hover ? '1px solid var(--border-gold)' : '1px solid rgba(200,180,150,.25)',
          outlineOffset: '-1px',
          boxShadow: hover ? 'var(--shadow-lg)' : 'var(--shadow-md)',
          transition: 'box-shadow var(--dur-slow) var(--ease-out), outline-color var(--dur-slow) var(--ease-out)',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, background: p.grad, transform: hover ? 'scale(1.08)' : 'scale(1)', transition: 'transform var(--dur-reveal) var(--ease-out)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'var(--scrim-image)', opacity: hover ? 1 : 0.5, transition: 'opacity var(--dur-slow) var(--ease-out)' }} />
        <span style={{
          position: 'absolute', top: '12px', left: '12px',
          padding: '4px 9px', fontFamily: 'var(--font-sans)', fontSize: 'var(--fs-eyebrow)',
          fontWeight: 'var(--fw-semibold)', letterSpacing: 'var(--ls-label)', textTransform: 'uppercase',
          color: 'var(--text-on-gold)', background: 'var(--gold-500)', borderRadius: 'var(--radius-xs)',
          opacity: hover ? 1 : 0, transition: 'opacity var(--dur-base) var(--ease-out)',
        }}>{p.day}</span>
        <span style={{
          position: 'absolute', left: '14px', bottom: '12px', right: '14px', textAlign: 'left',
          fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--text-primary)',
          transform: hover ? 'translateY(0)' : 'translateY(8px)', opacity: hover ? 1 : 0,
          transition: 'all var(--dur-slow) var(--ease-out)',
        }}>{p.caption}</span>
      </button>
    );
  }

  return (
    <section data-screen-label="Photo Wall" style={{ padding: 'clamp(72px,11vh,140px) 0', background: '#f7f3ee', overflow: 'hidden' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {rows.map((row, ri) => (
          <div key={ri} className="rp-row" style={{ overflow: 'hidden' }}>
            <div className={'rp-track rp-marquee-' + dirs[ri]} style={{ display: 'flex', gap: '20px', width: 'max-content' }}>
              {[...row, ...row].map((p, i) => (
                <Tile key={ri + '-' + i} p={p} w={widths[(i + ri) % widths.length]} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
window.PhotoWall = PhotoWall;
