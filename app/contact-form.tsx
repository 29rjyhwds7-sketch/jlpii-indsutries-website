'use client';

import { FormEvent, useState } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('submitting');

    const form = event.currentTarget;
    const formData = new FormData(form);
    const body = new URLSearchParams();
    formData.forEach((value, key) => body.append(key, String(value)));

    try {
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });

      if (!response.ok) throw new Error('Submission failed');

      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form className="form" name="jlpii-contact" method="POST" onSubmit={handleSubmit}>
      <input type="hidden" name="form-name" value="jlpii-contact" />
      <p style={{ display: 'none' }}>
        <label>Do not fill this out: <input name="bot-field" /></label>
      </p>
      <input name="name" placeholder="Name" required />
      <input name="company" placeholder="Company" />
      <input type="tel" name="phone" placeholder="Phone" />
      <input type="email" name="email" placeholder="Your email" required />
      <select name="interest" defaultValue="">
        <option value="" disabled>Project type</option>
        <option>Engineering Consulting</option>
        <option>Manufacturing Strategy</option>
        <option>AI / Automation</option>
        <option>Prototype Development</option>
        <option>Other</option>
      </select>
      <textarea name="message" placeholder="Tell me about the project" required />
      <button type="submit" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Sending…' : 'Send Inquiry'}
      </button>
      <p className="form-status" aria-live="polite">
        {status === 'success' && 'Thank you. Your inquiry has been sent.'}
        {status === 'error' && 'Your inquiry could not be sent. Please try again.'}
      </p>
    </form>
  );
}
