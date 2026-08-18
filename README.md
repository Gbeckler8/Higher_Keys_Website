# The Higher Keys — Website

A full-stack site for Brown University's oldest all-gender a cappella group.
React + TypeScript (Vite) frontend, Express backend for the contact form.

## Structure

```
client/   React/TypeScript frontend (Vite)
server/   Express API (contact form submissions)
```

## Running locally

```bash
npm run install:all   # installs root, client, and server dependencies
npm run dev            # runs client (http://localhost:5173) + server (http://localhost:4000)
```

The client dev server proxies `/api/*` requests to the Express server, so the
contact form works out of the box in development.

## Content to customize

- **`client/src/components/About.tsx`** — replace the placeholder founding
  story with your exact history (year, founders, traditions). Marked with a
  `TODO` comment.
- **`client/src/components/Videos.tsx`** — the `VIDEOS` array at the top of
  the file has `id: null` placeholders. Paste in real YouTube video IDs (the
  part after `watch?v=` in a video URL) to replace the "coming soon" cards.
- **`client/src/components/Gallery.tsx`** — the `TILES` array. Drop new photos
  into `client/public/images/` and add an entry with the file path.
- **`client/public/images/`** — currently seeded with the group's real logo
  and performance photos pulled from thehigherkeys.com. Swap or add to these
  freely.

## Contact form

**Locally**, submissions POST to `server/src/index.js` (`/api/contact`),
which validates the payload and appends it to
`server/data/contact-submissions.json` (not committed to git — contains real
names/emails). This is only for local dev convenience — no email is sent.

**In production (Vercel)**, the same `/api/contact` path is handled instead
by [`api/contact.js`](api/contact.js), a Vercel serverless function that
emails the submission via [Resend](https://resend.com). Serverless functions
have an ephemeral filesystem, so writing to a JSON file (like the local
server does) won't persist — hence the switch to email delivery.

## Deploying to Vercel

1. Sign up for Resend (free tier is plenty for a contact form) and verify a
   sending domain, or use their default `onboarding@resend.dev` sender for
   testing.
2. In the Vercel project settings, set these environment variables:
   - `RESEND_API_KEY` — from your Resend dashboard
   - `CONTACT_TO_EMAIL` — where booking inquiries should land (e.g.
     `higher_keys@brown.edu`)
   - `CONTACT_FROM_EMAIL` — optional, defaults to
     `The Higher Keys <onboarding@resend.dev>`
3. Import the repo into Vercel. `vercel.json` at the repo root already points
   the build at `client/dist` and Vercel auto-detects `api/contact.js` as a
   serverless function — no extra config needed.
4. Both the static site and the contact form's serverless invocations stay
   within Vercel's free Hobby tier for typical traffic on a small site.

## Production build (self-hosting instead of Vercel)

```bash
npm run build          # builds the client into client/dist
```

Serve `client/dist` as static files from your host of choice, and deploy
`server/` (with a real `PORT` env var) as a small Node service. Point the
frontend's `/api` requests at the deployed server's URL (e.g. via a reverse
proxy or by setting the Vite dev proxy target for a staging build). You'll
likely want to swap the file-write in `server/src/index.js` for the same
Resend-based delivery used in `api/contact.js`.
