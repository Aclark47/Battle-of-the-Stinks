module.exports = (req, res) => {
  const e = process.env;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify({
    url: e.SUPABASE_URL || e.NEXT_PUBLIC_SUPABASE_URL || '',
    key: e.SUPABASE_PUBLISHABLE_KEY || e.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || e.SUPABASE_ANON_KEY || e.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
  }));
};
