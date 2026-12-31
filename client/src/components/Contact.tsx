import { FormEvent, useState } from 'react';
import './Contact.css';
import { SOCIALS } from './socials';

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => null))?.error ?? 'Something went wrong.');
      setStatus('success');
      form.reset();
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    }
  }

  return (
    <section id="contact" className="contact section-pad">
      <div className="wrap contact__grid">
        <div className="contact__intro">
          <span className="index-mark">04</span>
          <span className="eyebrow">Get In Touch</span>
          <h2 className="contact__title">
            Book the Keys
            <br />
            for your event.
          </h2>
          <p className="contact__lede">
            Arch sings, formals, alumni weekends, showcases — if it calls for
            live jazz harmony, we'd love to hear from you.
          </p>

          <ul className="contact__socials">
            {SOCIALS.map(({ label, value, href, icon: Icon }) => (
              <li key={label}>
                <a href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer">
                  <Icon />
                  <span>
                    <strong>{label}</strong>
                    {value}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form className="contact__form" onSubmit={handleSubmit}>
          <div className="contact__field">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" required autoComplete="name" />
          </div>
          <div className="contact__field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" required autoComplete="email" />
          </div>
          <div className="contact__field">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={5} required />
          </div>

          <button className="btn btn-primary contact__submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send Message'}
          </button>

          {status === 'success' && (
            <p className="contact__notice contact__notice--ok">
              Thanks — we'll be in touch soon.
            </p>
          )}
          {status === 'error' && (
            <p className="contact__notice contact__notice--err">{error}</p>
          )}
        </form>
      </div>
    </section>
  );
}
