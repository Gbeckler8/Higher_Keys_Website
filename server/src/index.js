import express from 'express';
import cors from 'cors';
import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, '..', 'data', 'contact-submissions.json');
const PORT = process.env.PORT || 4000;

const app = express();
app.use(cors());
app.use(express.json());

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function readSubmissions() {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.post('/api/contact', async (req, res) => {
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
    receivedAt: new Date().toISOString(),
  };

  const submissions = await readSubmissions();
  submissions.push(submission);
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(submissions, null, 2));

  console.log(`[contact] New message from ${submission.name} <${submission.email}>`);
  res.status(201).json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Higher Keys API listening on http://localhost:${PORT}`);
});
