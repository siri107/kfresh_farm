import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { config } from '../config.js';
import { contact, inr, milkNames, planFor, prices } from '../data/content.js';

export default function ContactForm() {
  const [params] = useSearchParams();
  const [status, setStatus] = useState('idle');
  const type = params.get('type');
  const qty = Number(params.get('qty'));
  const days = Number(params.get('days'));
  const plan = prices[type]?.[qty]?.[days]
    ? `${milkNames[type]}, ${qty / 1000} L/day, ${days} days, ${inr(planFor(type, qty, days).price)}`
    : '';

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (plan) data.plan = plan;

    if (!config.formEndpoint) {
      const body = Object.entries(data).map(([key, value]) => `${key}: ${value}`).join('\n');
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent('Delivery enquiry')}&body=${encodeURIComponent(body)}`;
      setStatus('email');
      return;
    }

    setStatus('loading');
    try {
      const res = await fetch(config.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(res.statusText);
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form className="card form" onSubmit={submit} noValidate>
      {plan && <p className="selected">Selected plan: {plan}</p>}
      <label>Name<input name="name" autoComplete="name" /></label>
      <label>Phone Number<input name="phone" type="tel" autoComplete="tel" /></label>
      <label>Email (Optional)<input name="email" type="email" autoComplete="email" /></label>
      <label>Milk Type
        <select name="milkType" defaultValue={milkNames[type] ?? 'Cow Milk'}>
          {Object.values(milkNames).map((n) => <option key={n}>{n}</option>)}
        </select>
      </label>
      <label>Number of Litres<input name="litres" type="number" min="0" step="0.5" defaultValue={plan ? qty / 1000 : ''} /></label>
      <button className="btn" disabled={status === 'loading'}>{status === 'loading' ? 'Sending…' : 'Send Enquiry'}</button>
      <p role="status" className={`status ${status}`}>
        {status === 'success' && 'Thank you. Your enquiry has been sent.'}
        {status === 'error' && `Sorry, that did not send. Please call ${contact.phones[0]}.`}
        {status === 'email' && 'Your email app should open with the enquiry filled in. Press send there to reach us.'}
      </p>
    </form>
  );
}
