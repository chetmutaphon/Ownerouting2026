/* SiteNav — fixed top bar. Transparent over the hero, settles to solid ink
   once the page scrolls. Composes the DS logo + Button. */
(function () {
  const { useState, useEffect } = React;

  function SiteNav({ onJump }) {
    const RDS = window.RenaissancePhuketRecapDesignSystem_dc2f2f || {};
    const { Button } = RDS;
    const [solid, setSolid] = useState(false);

    useEffect(() => {
      const onScroll = () => setSolid(window.scrollY > 80);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
      return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const link = (label, target) => (
      React.createElement('button', {
        key: target,
        onClick: () => onJump && onJump(target),
        style: {
          background: 'none', border: 'none', cursor: 'pointer',
          color: 'var(--text-secondary)', fontFamily: 'var(--font-sans)',
          fontSize: 'var(--fs-caption)', fontWeight: 'var(--fw-semibold)',
          letterSpacing: 'var(--ls-label)', textTransform: 'uppercase',
          padding: '6px 2px', transition: 'color var(--dur-base) var(--ease-out)',
        },
        onMouseEnter: (ev) => (ev.currentTarget.style.color = 'var(--text-primary)'),
        onMouseLeave: (ev) => (ev.currentTarget.style.color = 'var(--text-secondary)'),
      }, label)
    );

    return React.createElement('header', {
      style: {
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: solid ? '14px var(--gutter)' : '24px var(--gutter)',
        background: solid ? 'rgba(255,255,255,.92)' : 'transparent',
        backdropFilter: solid ? 'blur(14px) saturate(140%)' : 'none',
        borderBottom: solid ? '1px solid rgba(200,180,150,.2)' : '1px solid transparent',
        transition: 'all var(--dur-base) var(--ease-out)',
      },
    }, [
      React.createElement('img', {
        key: 'logo', src: solid ? './assets/logo/renaissance-logo-black.png' : './assets/logo/renaissance-logo-linen.png', alt: 'Renaissance Phuket',
        style: { height: solid ? '30px' : '38px', width: 'auto', transition: 'height var(--dur-base) var(--ease-out)' },
      }),
      React.createElement('nav', {
        key: 'nav',
        style: { display: 'flex', alignItems: 'center', gap: 'clamp(16px,3vw,34px)' },
      }, [
        React.createElement('div', { key: 'links', className: 'rp-nav-links', style: { display: 'flex', gap: 'clamp(16px,2.4vw,30px)' } }, [
          link('Highlights', 'highlight'),
          link('Gallery', 'gallery'),
          link('Message', 'message'),
        ]),
        Button && React.createElement(Button, { key: 'cta', variant: 'secondary', size: 'sm', onClick: () => onJump && onJump('download') }, 'Download'),
      ]),
    ]);
  }

  window.SiteNav = SiteNav;
})();
