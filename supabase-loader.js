/* ── RPLoadFromSupabase ──────────────────────────────────────────────────
   Fetches photo listings + video from Supabase Storage and updates
   window.RPData so React can re-render with real media.

   Returns true  → photos were loaded (triggers re-render in App)
   Returns false → not configured or fetch failed (placeholders stay)
   ─────────────────────────────────────────────────────────────────────── */
window.RPLoadFromSupabase = async function () {
  const cfg = window.RPSupabaseConfig;

  // Bail early if not configured
  if (!cfg || !cfg.url || cfg.url.startsWith('YOUR_')) {
    console.info('[RP Supabase] Not configured — placeholder data in use.');
    return false;
  }

  if (!window.supabase) {
    console.warn('[RP Supabase] Supabase JS SDK not loaded.');
    return false;
  }

  const sb = window.supabase.createClient(cfg.url, cfg.anonKey);
  const IMG = /\.(jpe?g|png|webp|gif|avif)$/i;
  const VID = /\.(mp4|mov|webm|m4v)$/i;
  const photos = [];

  // ── Fetch photos for each day ──────────────────────────────────────────
  const DAYS = [
    ['Day1', 'Day 1'],
    ['Day2', 'Day 2'],
    ['Day3', 'Day 3'],
  ];

  for (const [folder, label] of DAYS) {
    const { data, error } = await sb.storage
      .from(cfg.bucket)
      .list(folder, { limit: 300, sortBy: { column: 'name', order: 'asc' } });

    if (error) {
      console.warn(`[RP Supabase] ${folder}:`, error.message);
      continue;
    }

    (data || [])
      .filter(f => f.name && IMG.test(f.name))
      .forEach((file, i) => {
        const { data: u } = sb.storage
          .from(cfg.bucket)
          .getPublicUrl(`${folder}/${file.name}`);

        photos.push({
          id:      `${folder}-${i}`,
          day:     label,
          caption: file.name.replace(/\.\w+$/, '').replace(/[-_]+/g, ' '),
          src:     u.publicUrl,
          grad:    null,           // real photo — no gradient placeholder
          tall:    i % 3 === 1,   // masonry rhythm
        });
      });
  }

  // ── Fetch video ────────────────────────────────────────────────────────
  const { data: vData } = await sb.storage
    .from(cfg.bucket)
    .list('Video', { limit: 10 });

  const vFile = (vData || []).find(f => VID.test(f.name));
  if (vFile) {
    const { data: vu } = sb.storage
      .from(cfg.bucket)
      .getPublicUrl(`Video/${vFile.name}`);
    window.RPData.videoUrl = vu.publicUrl;
  }

  // ── Update global data ─────────────────────────────────────────────────
  if (photos.length) {
    window.RPData.photos = photos;
    console.info(
      `[RP Supabase] Loaded ${photos.length} photos.` +
      (vFile ? ` Video: ${vFile.name}` : ' No video found.')
    );
  } else {
    console.warn('[RP Supabase] No photos found — check bucket name and folder structure.');
  }

  return photos.length > 0;
};
