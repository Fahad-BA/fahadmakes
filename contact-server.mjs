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

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function riyadhTime(d) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Riyadh', weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
    hour: 'numeric', minute: '2-digit', hour12: true
  }).format(d);
}

function buildText(name, email, message, when) {
  return 'New contact form message — FahadMakes.com\n\n' +
    'Name: ' + name + '\n' +
    'Email: ' + email + '\n' +
    'Received: ' + when + ' (Riyadh)\n\n' +
    message + '\n\n' +
    '—\nReply to this email to answer ' + name + ' directly.';
}

function buildHtml(name, email, message, when) {
  const msgHtml = esc(message).replace(/\n/g, '<br>');
  const mailto = 'mailto:' + encodeURIComponent(email) + '?subject=' + encodeURIComponent('Re: FahadMakes contact');
  return '<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>\n' +
  '<body style="margin:0; padding:0; background:#f4f4f4;">\n' +
  '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4; padding:28px 12px;">\n<tr><td align="center">\n' +
  '<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px; width:100%; background:#ffffff; border:1px solid #e6e6e6; border-radius:14px; overflow:hidden; font-family:Arial, Helvetica, sans-serif;">\n' +
  // header
  '<tr><td style="background:#111111; padding:20px 26px;">' +
  '<span style="display:inline-block; background:#ffffff; color:#111111; font-weight:800; font-size:15px; line-height:1; padding:7px 8px; border-radius:6px; letter-spacing:-.5px;">F.</span>' +
  '<span style="color:#f2f2f2; font-size:19px; margin-left:10px;"><span style="font-weight:800;">Fahad</span><span style="font-weight:400; color:#9a9a9a;">Makes</span></span>' +
  '</td></tr>\n' +
  // title + meta
  '<tr><td style="padding:24px 26px 0;">' +
  '<div style="font-size:20px; font-weight:700; color:#111111;">New contact message</div>' +
  '<div style="font-size:13px; color:#6b6b6b; margin-top:4px;">' + esc(when) + ' (Riyadh)</div>' +
  '</td></tr>\n' +
  // sender line
  '<tr><td style="padding:18px 26px 0;">' +
  '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14.5px; color:#111111;">' +
  '<tr><td style="padding:5px 0; color:#6b6b6b; width:64px;">From</td><td style="padding:5px 0;"><strong>' + esc(name) + '</strong></td></tr>' +
  '<tr><td style="padding:5px 0; color:#6b6b6b;">Email</td><td style="padding:5px 0;"><a href="mailto:' + esc(email) + '" style="color:#111111; text-decoration:underline;">' + esc(email) + '</a></td></tr>' +
  '</table></td></tr>\n' +
  // message block
  '<tr><td style="padding:18px 26px 0;">' +
  '<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="background:#fafafa; border:1px solid #e6e6e6; border-radius:10px; padding:16px 18px; font-size:15px; line-height:1.65; color:#111111;">' + msgHtml + '</td></tr></table>' +
  '</td></tr>\n' +
  // reply button
  '<tr><td style="padding:22px 26px 26px;">' +
  '<a href="' + mailto + '" style="display:inline-block; background:#111111; color:#ffffff; font-size:14.5px; font-weight:600; text-decoration:none; padding:11px 22px; border-radius:999px;">Reply to ' + esc(name) + '</a>' +
  '</td></tr>\n' +
  // footer
  '<tr><td style="border-top:1px solid #e6e6e6; padding:16px 26px; font-size:12.5px; color:#6b6b6b;">Sent from the contact form at fahadmakes.com. Replying to this email goes straight to the sender.</td></tr>\n' +
  '</table>\n</td></tr></table>\n</body></html>';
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
    const when = riyadhTime(new Date());
    try {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { 'Authorization': 'Bearer ' + KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: FROM,
          to: [TO],
          reply_to: email,
          subject: 'FahadMakes contact: ' + name,
          text: buildText(name, email, message, when),
          html: buildHtml(name, email, message, when)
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
