// SpeakQuest Serverless AI Voice Tutor Endpoint (Vercel Node.js Function)
// Uses server-side GEMINI_API_KEY or OPENAI_API_KEY (never exposed to client/APK).

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Cache-Control': 'no-store'
};

// Lightweight best-effort per-instance sliding-window limiter (30 req/min/IP)
const rateBucket = new Map();
function allowRequest(ip) {
  const now = Date.now();
  const win = 60 * 1000;
  const arr = (rateBucket.get(ip) || []).filter(ts => now - ts < win);
  if (arr.length >= 30) return false;
  arr.push(now);
  rateBucket.set(ip, arr);
  if (rateBucket.size > 500) {
    const firstKey = rateBucket.keys().next().value;
    rateBucket.delete(firstKey);
  }
  return true;
}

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

function extractJsonBlock(raw) {
  const txt = String(raw || '').trim();
  const fenced = txt.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : txt;
  try {
    return JSON.parse(candidate);
  } catch (e) {
    const s = candidate.indexOf('{');
    const end = candidate.lastIndexOf('}');
    if (s !== -1 && end > s) {
      try { return JSON.parse(candidate.slice(s, end + 1)); } catch (_) {}
    }
    return null;
  }
}

module.exports = async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    Object.entries(CORS_HEADERS).forEach(([k, v]) => res.setHeader(k, v));
    return res.status(204).end();
  }

  const geminiKey = (process.env.GEMINI_API_KEY || '').trim();
  const openaiKey = (process.env.OPENAI_API_KEY || '').trim();

  if (req.method === 'GET') {
    return sendJson(res, 200, {
      ok: true,
      configured: Boolean(geminiKey || openaiKey),
      provider: geminiKey ? 'gemini' : (openaiKey ? 'openai' : 'none')
    });
  }

  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
  }

  if (!geminiKey && !openaiKey) {
    return sendJson(res, 503, {
      ok: false,
      configured: false,
      reason: 'AI_KEY_NOT_CONFIGURED',
      error: 'Server AI key not configured yet.'
    });
  }

  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'anon').split(',')[0].trim();
  if (!allowRequest(ip)) {
    return sendJson(res, 429, { ok: false, error: 'Too many requests. Please wait a few seconds.' });
  }

  const body = parseBody(req);
  const userText = String(body.userText || '').trim().slice(0, 420);
  if (!userText) {
    return sendJson(res, 400, { ok: false, error: 'userText is required' });
  }

  const scenario = String(body.scenario || 'free').slice(0, 40);
  const scenarioTitle = String(body.scenarioTitle || 'Open Daily Talk').slice(0, 80);
  const level = String(body.level || 'intermediate').slice(0, 20);
  const nativeLang = String(body.nativeLang || 'Hindi').slice(0, 32);
  const isExam = Boolean(body.isExam || /ielts|visa|interview|bpo|client/i.test(scenario));
  const history = Array.isArray(body.history) ? body.history.slice(-8) : [];

  const systemPrompt = [
    `You are SpeakQuest AI Voice Tutor helping a ${level} learner practice "${scenarioTitle}".`,
    `Return ONLY valid JSON (no markdown) with these exact keys:`,
    `{`,
    `  "reply": "Natural 1-2 sentence in-character conversational reply to keep the speaking session going.",`,
    `  "correction": "More natural/polished English version of what the learner just said (or empty string if already great).",`,
    `  "nativeExplanation": "Short helpful explanation in ${nativeLang} (with simple Roman script if non-Latin helps) explaining why & any grammar/tone tip.",`,
    `  "tip": "Short 1-line English coaching tip.",`,
    isExam
      ? `  "ieltsScores": { "fluency": 6.5, "lexical": 6.5, "grammar": 6.5, "pronunciation": 6.5, "overall": 6.5 }`
      : `  "ieltsScores": null`,
    `}`
  ].join('\n');

  try {
    let parsed = null;
    if (geminiKey) {
      const model = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
      const convo = history.map(m => `${m.role === 'coach' ? 'Tutor' : 'Learner'}: ${String(m.text || '').slice(0, 300)}`).join('\n');
      const gResp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(geminiKey)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: 'user', parts: [{ text: `${convo ? convo + '\n' : ''}Learner: ${userText}` }] }],
          generationConfig: { temperature: 0.55, maxOutputTokens: 280, responseMimeType: 'application/json' }
        })
      });
      if (!gResp.ok) {
        return sendJson(res, 502, { ok: false, error: `Upstream Gemini error ${gResp.status}` });
      }
      const gJson = await gResp.json();
      const text = gJson?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      parsed = extractJsonBlock(text);
    } else if (openaiKey) {
      const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
      const oResp = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${openaiKey}` },
        body: JSON.stringify({
          model,
          temperature: 0.55,
          max_tokens: 260,
          response_format: { type: 'json_object' },
          messages: [
            { role: 'system', content: systemPrompt },
            ...history.map(m => ({ role: m.role === 'coach' ? 'assistant' : 'user', content: String(m.text || '').slice(0, 300) })),
            { role: 'user', content: userText }
          ]
        })
      });
      if (!oResp.ok) {
        return sendJson(res, 502, { ok: false, error: `Upstream OpenAI error ${oResp.status}` });
      }
      const oJson = await oResp.json();
      const text = oJson?.choices?.[0]?.message?.content || '';
      parsed = extractJsonBlock(text);
    }

    if (!parsed || !parsed.reply) {
      return sendJson(res, 502, { ok: false, error: 'Malformed AI response' });
    }

    return sendJson(res, 200, {
      ok: true,
      configured: true,
      reply: String(parsed.reply).trim(),
      correction: String(parsed.correction || '').trim(),
      nativeExplanation: String(parsed.nativeExplanation || '').trim(),
      tip: String(parsed.tip || '').trim(),
      ieltsScores: parsed.ieltsScores || null
    });
  } catch (err) {
    return sendJson(res, 500, { ok: false, error: 'AI Tutor request failed' });
  }
};
