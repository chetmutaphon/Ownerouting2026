/* Hero — fullscreen cinematic opener with autoplay background video.
   Set videoSrc to your Party2026/Video/ highlight file path.
   Falls back to a champagne gradient when no video is provided.
   Layout variants: lowerLeft | center. */
function Hero({ layout = 'lowerLeft', videoSrc = null, content = {} }) {
  const DS = window.RenaissancePhuketRecapDesignSystem_dc2f2f || {};
  const { Eyebrow, ScrollIndicator } = DS;
  const D = window.RPData.event;
  const centered = layout === 'center';

  const eyebrow    = content.eyebrow    || (D.name + ' ' + D.year);
  const title1     = content.heroTitle1 || D.title;
  const title2     = content.heroTitle2 || '';
  const subtitle   = content.heroSubtitle || D.subtitle;
  const heroVideo  = content.heroVideoUrl || videoSrc;

  return (
    <section
      data-screen-label="Hero"
      style={{
        position: 'relative',
        height: '100svh',
        minHeight: '620px',
        overflow: 'hidden',
        background: '#0e0c08',
      }}
    >
      {/* ── Background video (autoplay, muted, looped) ── */}
      {heroVideo && (
        <video
          src={heroVideo}
          autoPlay muted loop playsInline
          style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', zIndex:0 }}
        />
      )}

      {!heroVideo && (
        <div style={{
          position: 'absolute', inset: 0, zIndex: 0,
          background:
            'radial-gradient(70% 70% at 72% 18%, rgba(240,180,40,.18), transparent 65%),' +
            'radial-gradient(60% 60% at 20% 88%, rgba(245,207,192,.20), transparent 60%),' +
            'linear-gradient(180deg,#1a140a 0%,#0e0c08 100%)',
        }} />
      )}

      {/* Dark cinematic scrim over video */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'linear-gradient(180deg, rgba(10,8,4,.35) 0%, rgba(10,8,4,.08) 40%, rgba(10,8,4,.72) 100%)',
      }} />

      {/* Vignette */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1, boxShadow: 'inset 0 0 200px 40px rgba(0,0,0,.55)' }} />

      {/* Muted / playing indicator */}
      {heroVideo && (
        <div style={{
          position: 'absolute', top: '108px', right: 'var(--gutter)', zIndex: 2,
          display: 'flex', alignItems: 'center', gap: '8px',
          color: 'rgba(255,255,255,.55)', fontSize: 'var(--fs-caption)',
          letterSpacing: 'var(--ls-label)', textTransform: 'uppercase',
        }}>
          <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--gold-400)', boxShadow: '0 0 10px var(--gold-400)', animation: 'rp-pulse 2s ease-in-out infinite' }} />
          Playing · Muted
        </div>
      )}

      {/* Text content */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2,
        display: 'flex', flexDirection: 'column',
        alignItems: centered ? 'center' : 'flex-start',
        justifyContent: centered ? 'center' : 'flex-end',
        textAlign: centered ? 'center' : 'left',
        padding: centered ? 'var(--gutter)' : '0 var(--gutter) clamp(96px,16vh,180px)',
      }}>
        <div style={{ maxWidth: '880px' }}>
          {Eyebrow && (
            <Eyebrow align={centered ? 'center' : 'left'} color="var(--gold-300)">{eyebrow}</Eyebrow>
          )}
          <h1 style={{ margin:'20px 0 0', fontFamily:'var(--font-display)', fontWeight:'700', fontSize:'var(--fs-display-xl)', lineHeight:'1.02', letterSpacing:'-0.03em', color:'#ffffff' }}>
            {title1}
            {title2 && <><br /><em style={{ fontWeight:'300', fontStyle:'italic', color:'rgba(255,255,255,.88)' }}>{title2}</em></>}
          </h1>
          <p style={{ margin:'18px 0 0', maxWidth:'520px', marginLeft:centered?'auto':0, marginRight:centered?'auto':0, fontFamily:'var(--font-sans)', fontSize:'clamp(1.1rem,2vw,1.4rem)', fontWeight:'400', color:'rgba(255,255,255,.65)', lineHeight:'1.5' }}>
            {subtitle}
          </p>
        </div>
      </div>

      {ScrollIndicator && (
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: '30px', zIndex: 2, display: 'flex', justifyContent: 'center' }}>
          <ScrollIndicator />
        </div>
      )}
    </section>
  );
}
window.Hero = Hero;
