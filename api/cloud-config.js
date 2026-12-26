// SpeakQuest Public Runtime Config Endpoint (Vercel Node.js Function)
// Exposes only public client credentials (Supabase URL + Anon Key) and feature flags.
// Zero secret keys are ever returned or bundled inside the APK.

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Cache-Control': 'public, max-age=60'
};

module.exports = async function handler(req, res) {
  Object.entries(CORS_HEADERS).forEach(([k, v]) => res.setHeader(k, v));
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'GET') return res.status(405).json({ ok: false, error: 'Method not allowed' });

  const supabaseUrl = (process.env.SUPABASE_URL || '').trim().replace(/\/+$/, '');
  const supabaseAnonKey = (process.env.SUPABASE_ANON_KEY || '').trim();
  const aiConfigured = Boolean((process.env.GEMINI_API_KEY || '').trim() || (process.env.OPENAI_API_KEY || '').trim());

  return res.status(200).json({
    ok: true,
    aiConfigured,
    supabaseConfigured: Boolean(supabaseUrl && supabaseAnonKey),
    supabaseUrl,
    supabaseAnonKey
  });
};
