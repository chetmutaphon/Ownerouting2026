/* Shared inline-SVG icons for the recap microsite kit.
   Stroke icons at 1.6–1.7 weight to match the refined hospitality feel. */
(function () {
  const S = (props, children) =>
    React.createElement('svg', Object.assign({
      width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none',
      stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round',
    }, props), children);

  const e = React.createElement;

  const Icons = {
    Download: (p) => S(p, [e('path', { key: 1, d: 'M12 3v12' }), e('path', { key: 2, d: 'M8 11l4 4 4-4' }), e('path', { key: 3, d: 'M5 21h14' })]),
    Play: (p) => e('svg', Object.assign({ width: 20, height: 20, viewBox: '0 0 24 24', fill: 'currentColor' }, p), e('path', { d: 'M7 4v16l13-8z' })),
    Photos: (p) => S(p, [e('rect', { key: 1, x: 3, y: 3, width: 18, height: 18, rx: 2 }), e('circle', { key: 2, cx: 8.5, cy: 9, r: 1.6 }), e('path', { key: 3, d: 'M21 16l-5-5L5 21' })]),
    Film: (p) => S(p, [e('rect', { key: 1, x: 3, y: 4, width: 18, height: 16, rx: 2 }), e('path', { key: 2, d: 'M3 9h18M3 15h18M8 4v16M16 4v16' })]),
    Close: (p) => S(p, [e('path', { key: 1, d: 'M6 6l12 12M18 6L6 18' })]),
    ChevronLeft: (p) => S(p, [e('path', { key: 1, d: 'M15 6l-6 6 6 6' })]),
    ChevronRight: (p) => S(p, [e('path', { key: 1, d: 'M9 6l6 6-6 6' })]),
    ArrowRight: (p) => S(p, [e('path', { key: 1, d: 'M5 12h14' }), e('path', { key: 2, d: 'M13 6l6 6-6 6' })]),
    Volume: (p) => S(p, [e('path', { key: 1, d: 'M11 5L6 9H3v6h3l5 4V5z' }), e('path', { key: 2, d: 'M16 9a3 3 0 010 6' })]),
    Menu: (p) => S(p, [e('path', { key: 1, d: 'M4 7h16M4 12h16M4 17h16' })]),
  };

  window.RPIcons = Icons;
})();
