/* Placeholder event data + visual helpers for the recap microsite kit.
   No hardcoded filenames — the real deployed site reads these from the
   Party2026/Day1|Day2|Day3|Video storage folders. Here we synthesise an
   elegant set of placeholder tiles so the layout reads as a real recap. */
(function () {
  // Restrained, photographic-feeling gradient placeholders (warm taupe / cool slate),
  // alternating so a wall of them looks like real imagery, not a swatch grid.
  const GRADS = [
    'linear-gradient(145deg,#f0ebe3,#e0d8ce)',
    'linear-gradient(145deg,#e8e0d8,#d8d0c8)',
    'linear-gradient(145deg,#f2ece4,#e4dcd4)',
    'linear-gradient(145deg,#e4dcd4,#d4ccc4)',
    'linear-gradient(145deg,#f4eee6,#e8e0d8)',
    'linear-gradient(145deg,#ece4dc,#dcd4cc)',
    'linear-gradient(145deg,#f0e8e0,#e0d8d0)',
    'linear-gradient(145deg,#e8e4dc,#d8d4cc)',
  ];

  const CAPTIONS = {
    'Day 1': ['Arrival & Welcome', 'Owners\u2019 Reception', 'Sunset Cocktails', 'Garden Soirée', 'First Toast', 'Lobby Lounge', 'Poolside Hour', 'Welcome Lantern'],
    'Day 2': ['Keynote Morning', 'Beachfront Brunch', 'Spa & Stillness', 'Afternoon Sail', 'Gala Dinner', 'The Long Table', 'Live Quartet', 'Midnight Terrace'],
    'Day 3': ['Sunrise Yoga', 'Farewell Brunch', 'Beach Awards', 'Group Portrait', 'Last Light', 'Departure Lounge', 'Until Next Year', 'One More Frame'],
  };

  function build(day, count) {
    const out = [];
    for (let i = 0; i < count; i++) {
      out.push({
        id: day.replace(/\s/g, '') + '-' + i,
        day,
        caption: CAPTIONS[day][i % CAPTIONS[day].length],
        grad: GRADS[(i + day.length) % GRADS.length],
        // varied aspect ratios for the masonry feel
        tall: i % 3 === 1,
      });
    }
    return out;
  }

  const photos = [
    ...build('Day 1', 8),
    ...build('Day 2', 8),
    ...build('Day 3', 8),
  ];

  window.RPData = {
    event: {
      name: 'Renaissance Owner Outing',
      year: '2026',
      title: 'Relive the Moments',
      subtitle: 'Three days at Renaissance Phuket Resort & Spa',
      dates: '14 \u2013 16 March 2026',
    },
    photos,
    grads: GRADS,
  };
})();
