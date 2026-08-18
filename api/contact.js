import { Resend } from 'resend';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const { name, email, event, message } = req.body ?? {};

  if (typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({ error: 'Name is required.' });
  }
  if (typeof email !== 'string' || !EMAIL_RE.test(email)) {
    return res.status(400).json({ error: 'A valid email is required.' });
  }
  if (typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({ error: 'Message is required.' });
  }

  const submission = {
    name: name.trim().slice(0, 200),
    email: email.trim().slice(0, 200),
    event: typeof event === 'string' ? event.trim().slice(0, 200) : '',
    message: message.trim().slice(0, 4000),
  };

  if (!process.env.RESEND_API_KEY || !process.env.CONTACT_TO_EMAIL) {
    console.error('[contact] Missing RESEND_API_KEY or CONTACT_TO_EMAIL env var.');
    return res.status(500).json({ error: 'Contact form is not configured yet.' });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || 'The Higher Keys <onboarding@resend.dev>',
      to: process.env.CONTACT_TO_EMAIL,
      replyTo: submission.email,
      subject: `New booking inquiry from ${submission.name}`,
      text: [
        `Name: ${submission.name}`,
        `Email: ${submission.email}`,
        `Event: ${submission.event || '—'}`,
        '',
        submission.message,
      ].join('\n'),
    });
  } catch (err) {
    console.error('[contact] Resend error', err);
    return res.status(502).json({ error: 'Could not send message. Please email us directly.' });
  }

  return res.status(201).json({ ok: true });
}
