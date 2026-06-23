/* ── Supabase configuration ─────────────────────────────────────────────
   Fill in these three values from your Supabase project, then redeploy.

   1. Go to https://supabase.com → your project → Settings → API
   2. Copy "Project URL"  → url
   3. Copy "anon / public" key → anonKey
   4. Create a Storage bucket named "party2026" (set to Public)
      and upload photos into Day1/ Day2/ Day3/ and Video/ folders.
   ─────────────────────────────────────────────────────────────────────── */
window.RPSupabaseConfig = {
  url:     'https://prbzbtongxvzoppsrtwm.supabase.co',
  anonKey: 'sb_publishable_smha1fEAN8IkJlImYYA24Q_ke1yVQxb',
  bucket:  'party2026',               // Storage bucket name

  /* Expected folder structure inside the bucket:
       party2026/
         Day1/   ← JPEG / PNG / WebP photos from Day 1
         Day2/   ← Day 2 photos
         Day3/   ← Day 3 photos
         Video/  ← highlight film (MP4 / MOV / WebM)               */
};
