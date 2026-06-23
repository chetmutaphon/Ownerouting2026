/* Lightbox — fullscreen photo viewer with prev/next, keyboard nav + download button. */
function Lightbox({ photos, index, onClose, onPrev, onNext }) {
  const { useEffect } = React;
  const Icons = window.RPIcons;
  const open = index != null;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, onPrev, onNext]);

  if (!open) return null;
  const p = photos[index];

  const iconBtn = (content, onClick, label, extra) => (
    <button onClick={onClick} aria-label={label} title={label} style={{
      width: '48px', height: '48px', borderRadius: '50%', cursor: 'pointer', flexShrink: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'rgba(255,255,255,.10)', border: '1px solid rgba(255,255,255,.22)',
      color: '#fff', backdropFilter: 'blur(8px)', transition: 'all var(--dur-base) var(--ease-out)',
      ...extra,
    }}
      onMouseEnter={(e) => { e.currentTarget.style.background='var(--gold-500)'; e.currentTarget.style.color='#1a1208'; e.currentTarget.style.borderColor='var(--gold-500)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.background='rgba(255,255,255,.10)'; e.currentTarget.style.color='#fff'; e.currentTarget.style.borderColor='rgba(255,255,255,.22)'; }}
    >{content}</button>
  );

  const navBtn = (onClick, child, side) => (
    <button onClick={onClick} aria-label={side} style={{
      position: 'absolute', top: '50%', transform: 'translateY(-50%)', [side]: 'clamp(12px,3vw,40px)',
      width: '54px', height: '54px', borderRadius: '50%', cursor: 'pointer',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'rgba(255,255,255,.10)', border: '1px solid rgba(255,255,255,.22)', color: '#fff',
      backdropFilter: 'blur(8px)', transition: 'all var(--dur-base) var(--ease-out)',
    }}
      onMouseEnter={(e) => { e.currentTarget.style.background='var(--gold-500)'; e.currentTarget.style.color='#1a1208'; }}
      onMouseLeave={(e) => { e.currentTarget.style.background='rgba(255,255,255,.10)'; e.currentTarget.style.color='#fff'; }}
    >{child}</button>
  );

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 100,
        background: 'rgba(20,14,6,.88)', backdropFilter: 'blur(18px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'clamp(20px,5vw,70px)',
        animation: 'rp-fade var(--dur-base) var(--ease-out)',
      }}
    >
      {/* top-right controls: download + close */}
      <div style={{ position: 'absolute', top: 'clamp(16px,3vw,32px)', right: 'clamp(16px,3vw,32px)', display: 'flex', gap: '10px' }}>
        <a
          href={p.src || '#'}
          download={p.caption ? (p.caption + '.jpg') : 'photo.jpg'}
          onClick={!p.src ? (e) => e.preventDefault() : undefined}
          title="Download photo"
          style={{
            width: '48px', height: '48px', borderRadius: '50%', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(255,255,255,.10)', border: '1px solid rgba(255,255,255,.22)',
            color: '#fff', backdropFilter: 'blur(8px)', transition: 'all var(--dur-base) var(--ease-out)',
            textDecoration: 'none',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background='var(--gold-500)'; e.currentTarget.style.color='#1a1208'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background='rgba(255,255,255,.10)'; e.currentTarget.style.color='#fff'; }}
        >
          {Icons && <Icons.Download width={20} height={20} />}
        </a>
        {iconBtn(Icons && <Icons.Close width={22} height={22} />, onClose, 'Close')}
      </div>

      {navBtn((e) => { e.stopPropagation(); onPrev(); }, Icons && <Icons.ChevronLeft width={24} height={24} />, 'left')}
      {navBtn((e) => { e.stopPropagation(); onNext(); }, Icons && <Icons.ChevronRight width={24} height={24} />, 'right')}

      <figure onClick={(e) => e.stopPropagation()} style={{ margin: 0, maxWidth: '1100px', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
        <div style={{ width: '100%', aspectRatio: '3 / 2', borderRadius: 'var(--radius-md)', overflow: 'hidden', background: p.grad, border: '1px solid rgba(240,180,40,.35)', boxShadow: '0 28px 70px -24px rgba(0,0,0,.8)' }} />
        <figcaption style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span style={{ padding: '5px 11px', fontFamily: 'var(--font-sans)', fontSize: 'var(--fs-eyebrow)', fontWeight: 'var(--fw-semibold)', letterSpacing: 'var(--ls-label)', textTransform: 'uppercase', color: '#1a1208', background: 'var(--gold-500)', borderRadius: 'var(--radius-xs)' }}>{p.day}</span>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: '#fff' }}>{p.caption}</span>
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--fs-caption)', color: 'rgba(255,255,255,.5)', fontVariantNumeric: 'tabular-nums' }}>{index + 1} / {photos.length}</span>
        </figcaption>
      </figure>
    </div>
  );
}
window.Lightbox = Lightbox;
