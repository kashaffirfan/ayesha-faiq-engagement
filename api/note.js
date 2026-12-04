// Vercel serverless function: emails a guest's sweet note to Ayesha & Faiq.
// Needs env vars GMAIL_USER and GMAIL_APP_PASSWORD (see README).
const nodemailer = require('nodemailer');

const TO = ['ayeshasalman899@gmail.com', 'faiqahmed@gmail.com'];

const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  if (b.website) return res.status(200).json({ ok: true }); // honeypot: silently drop bots

  const name = String(b.name || '').trim().slice(0, 100);
  const message = String(b.message || '').trim().slice(0, 5000);
  if (!message) return res.status(400).json({ error: 'Empty note' });

  const { GMAIL_USER, GMAIL_APP_PASSWORD } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) return res.status(500).json({ error: 'Email not configured' });

  const transport = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
  });

  const from = name || 'A guest';
  try {
    await transport.sendMail({
      from: `"Engagement Notes" <${GMAIL_USER}>`,
      to: TO,
      subject: `A sweet note for Ayesha & Faiq from ${from}`,
      text: `${message}\n\n— ${from}`,
      html: `<div style="font-family:Georgia,serif;font-size:16px;line-height:1.6;color:#3b2a4d">
        <p style="white-space:pre-wrap">${esc(message)}</p>
        <p style="color:#7a6a8a">— ${esc(from)}</p></div>`,
    });
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    return res.status(502).json({ error: 'Could not send' });
  }
};
