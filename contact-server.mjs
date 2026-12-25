// FahadMakes contact form mailer — POST /contact -> Resend -> CONTACT_TO (server-side only)
import http from 'node:http';
import fs from 'node:fs';

const env = {};
for (const line of fs.readFileSync(new URL('./.env', import.meta.url), 'utf8').split('\n')) {
  const i = line.indexOf('=');
  if (i > 0) env[line.slice(0, i).trim()] = line.slice(i + 1).trim();
}
const KEY = env.RESEND_API_KEY;
const TO = env.CONTACT_TO;
const FROM = env.CONTACT_FROM || 'FahadMakes <contact@mail.fhidan.com>';
const hits = new Map(); // ip -> [timestamps]

function rateLimited(ip) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter(t => now - t < 3600_000);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > 5;
}

const server = http.createServer((req, res) => {
  const send = (code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(obj)); };
  if (req.method !== 'POST' || req.url !== '/contact') return send(404, { ok: false });
  let body = '';
  req.on('data', c => { body += c; if (body.length > 32768) req.destroy(); });
  req.on('end', async () => {
    let d;
    try { d = JSON.parse(body); } catch { return send(400, { ok: false }); }
    if (d.website) return send(200, { ok: true }); // honeypot: silently drop
    const name = String(d.name || '').slice(0, 80).trim();
    const email = String(d.email || '').slice(0, 120).trim();
    const message = String(d.message || '').slice(0, 4000).trim();
    if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return send(400, { ok: false });
    const ip = req.headers['x-real-ip'] || req.socket.remoteAddress || 'unknown';
    if (rateLimited(ip)) return send(429, { ok: false });
    try {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { 'Authorization': 'Bearer ' + KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: FROM,
          to: [TO],
          reply_to: email,
          subject: 'FahadMakes contact: ' + name,
          text: 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message
        })
      });
      if (!r.ok) { console.error('resend', r.status, await r.text()); return send(502, { ok: false }); }
      return send(200, { ok: true });
    } catch (e) {
      console.error('send failed', e);
      return send(502, { ok: false });
    }
  });
});
server.listen(8121, '127.0.0.1', () => console.log('fahadmakes-mail on 8121'));
