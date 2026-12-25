'use client';

import { useState, type FormEvent } from 'react';
import { site } from '@/config/site';

const whatsapp = site.whatsapp.replace(/\D/g, '');

/** There is no server behind this form: it opens WhatsApp or email with the message filled in. */
export function DemoForm() {
  const [status, setStatus] = useState('');

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const text = [
      'I would like a demo of Retail Billing.',
      `Name: ${form.get('name')}`,
      `Shop: ${form.get('shop')}`,
      `Phone: ${form.get('phone')}`,
      form.get('msg') && `We sell: ${form.get('msg')}`,
    ].filter(Boolean).join('\n');

    if (whatsapp) {
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      setStatus('WhatsApp is opening with your message. Press send there to finish.');
    } else if (site.email) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Demo request')}&body=${encodeURIComponent(text)}`;
      setStatus('Your email app is opening with your message. Press send there to finish.');
    } else {
      setStatus('Not sent: this site has no contact details yet. Add them in src/config/site.ts.');
    }
  };

  return (
    <form id="form" onSubmit={onSubmit}>
      <label htmlFor="name">Your name</label>
      <input id="name" name="name" autoComplete="name" required maxLength={80} />
      <label htmlFor="shop">Shop name and city</label>
      <input id="shop" name="shop" required maxLength={120} />
      <label htmlFor="phone">Phone number</label>
      <input id="phone" name="phone" type="tel" autoComplete="tel" required pattern="[0-9+ \-]{10,16}" title="A phone number with at least 10 digits" />
      <label htmlFor="msg">What do you sell? (optional)</label>
      <textarea id="msg" name="msg" rows={3} maxLength={500} />
      <button className="btn">{whatsapp ? 'Send on WhatsApp' : 'Send request'}</button>
      <p id="sent" role="status">{status}</p>
    </form>
  );
}
