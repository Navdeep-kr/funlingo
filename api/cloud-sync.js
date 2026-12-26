// SpeakQuest Authenticated Cloud Sync Proxy (Vercel Node.js Function)
// Proxies authenticated Supabase user progress backups (streaks, notes, XP, purchases)
// using the caller's verified Supabase JWT so RLS enforces strict per-user access.

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Cache-Control': 'no-store'
};

function sendJson(res, status, data) {
  Object.entries(CORS_HEADERS).forEach(([k, v]) => res.setHeader(k, v));
  res.status(status).json(data);
}

function parseBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'string') {
    try { return JSON.parse(req.body); } catch (e) { return {}; }
  }
  return req.body;
}

module.exports = async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    Object.entries(CORS_HEADERS).forEach(([k, v]) => res.setHeader(k, v));
    return res.status(204).end();
  }

  const supabaseUrl = (process.env.SUPABASE_URL || '').trim().replace(/\/+$/, '');
  const supabaseAnonKey = (process.env.SUPABASE_ANON_KEY || '').trim();
  if (!supabaseUrl || !supabaseAnonKey) {
    return sendJson(res, 503, { ok: false, configured: false, error: 'Cloud sync not configured yet.' });
  }

  const authHeader = String(req.headers.authorization || '');
  const jwt = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!jwt) {
    return sendJson(res, 401, { ok: false, error: 'Missing Supabase session token.' });
  }

  try {
    // Verify JWT via Supabase Auth /user endpoint
    const userResp = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: { apikey: supabaseAnonKey, Authorization: `Bearer ${jwt}` }
    });
    if (!userResp.ok) {
      return sendJson(res, 401, { ok: false, error: 'Session expired. Please sign in with Google again.' });
    }
    const user = await userResp.json();
    const userId = user?.id;
    if (!userId) {
      return sendJson(res, 401, { ok: false, error: 'Invalid user session.' });
    }

    if (req.method === 'GET') {
      const r = await fetch(`${supabaseUrl}/rest/v1/speakquest_user_backups?user_id=eq.${encodeURIComponent(userId)}&select=payload,updated_at,display_name,email`, {
        headers: { apikey: supabaseAnonKey, Authorization: `Bearer ${jwt}` }
      });
      if (!r.ok) return sendJson(res, r.status, { ok: false, error: `Supabase read error ${r.status}` });
      const rows = await r.json();
      const row = Array.isArray(rows) ? rows[0] : null;
      return sendJson(res, 200, {
        ok: true,
        found: Boolean(row && row.payload),
        payload: row?.payload || '',
        updatedAt: row?.updated_at || null
      });
    }

    if (req.method === 'POST') {
      const body = parseBody(req);
      const payload = String(body.payload || '').trim();
      if (!payload || !payload.startsWith('SQ1:') || payload.length > 250000) {
        return sendJson(res, 400, { ok: false, error: 'Invalid backup payload.' });
      }
      const nowIso = new Date().toISOString();
      const upsert = await fetch(`${supabaseUrl}/rest/v1/speakquest_user_backups?on_conflict=user_id`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: supabaseAnonKey,
          Authorization: `Bearer ${jwt}`,
          Prefer: 'resolution=merge-duplicates'
        },
        body: JSON.stringify({
          user_id: userId,
          email: user.email || '',
          display_name: String(user.user_metadata?.full_name || body.displayName || '').slice(0, 60),
          payload,
          updated_at: nowIso
        })
      });
      if (!upsert.ok) {
        return sendJson(res, upsert.status, { ok: false, error: `Supabase backup failed (${upsert.status})` });
      }
      return sendJson(res, 200, { ok: true, updatedAt: nowIso });
    }

    return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
  } catch (err) {
    return sendJson(res, 500, { ok: false, error: 'Cloud sync failed.' });
  }
};
