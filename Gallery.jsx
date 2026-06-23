/* Gallery — filterable masonry of the full event archive. FilterTabs scope to
   All / Day 1–3; tiles are DS PhotoCards; click opens the lightbox. In
   production the grid is populated from the storage folders, lazy-loaded. */
function Gallery({ onOpen, cardStyle = 'reveal' }) {
  const { useState } = React;
  const DS = window.RenaissancePhuketRecapDesignSystem_dc2f2f || {};
  const { Eyebrow, FilterTabs, PhotoCard, Divider, Badge } = DS;
  const photos = window.RPData.photos;
  const [day, setDay] = useState('All');

  const shown = day === 'All' ? photos : photos.filter((p) => p.day === day);
  const editorial = cardStyle === 'editorial';

  return (
    <section id="gallery" data-screen-label="Gallery" style={{ padding: 'var(--space-section) var(--gutter)', background: '#ffffff' }}>
      <div style={{ maxWidth: 'var(--container-wide)', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '18px', marginBottom: '46px' }}>
          {Eyebrow && <Eyebrow align="center">The Full Archive</Eyebrow>}
          <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 'var(--fw-semibold)', fontSize: 'var(--fs-display-lg)', lineHeight: 'var(--lh-tight)', letterSpacing: 'var(--ls-display)', color: 'var(--text-primary)' }}>
            Every Frame, by Day
          </h2>
          {Divider && <Divider width="160px" />}
          {FilterTabs && <FilterTabs value={day} onChange={setDay} />}
        </div>

        <div style={{ columnCount: 'var(--rp-cols, 4)', columnGap: '18px' }} className="rp-masonry">
          {shown.map((p) => (
            <div key={p.id} style={{ breakInside: 'avoid', marginBottom: '18px' }}>
              {editorial ? (
                <figure style={{ margin: 0 }}>
                  {PhotoCard && (
                    <PhotoCard aspect={p.tall ? '3 / 4' : '4 / 3'} onClick={() => onOpen && onOpen(photos.indexOf(p))}>
                      <div style={{ width: '100%', height: '100%', background: p.grad }} />
                    </PhotoCard>
                  )}
                  <figcaption style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '12px' }}>
                    {Badge && <Badge tone="soft">{p.day}</Badge>}
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', color: 'var(--text-secondary)' }}>{p.caption}</span>
                  </figcaption>
                </figure>
              ) : PhotoCard ? (
                <PhotoCard day={p.day} caption={p.caption} aspect={p.tall ? '3 / 4' : '4 / 3'} onClick={() => onOpen && onOpen(photos.indexOf(p))}>
                  <div style={{ width: '100%', height: '100%', background: p.grad }} />
                </PhotoCard>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
window.Gallery = Gallery;
