import { useState } from 'react';
import { Link } from 'react-router-dom';
import { durations, inr, milkNames, planFor, qtyNames } from '../data/content.js';

function Choice({ label, value, onChange, options }) {
  return (
    <fieldset>
      <legend>{label}</legend>
      <div className="pills">
        {options.map(([v, text]) => (
          <button type="button" key={v} aria-pressed={v === value} onClick={() => onChange(v)}>{text}</button>
        ))}
      </div>
    </fieldset>
  );
}

export default function SubscriptionCalculator() {
  const [type, setType] = useState('cow');
  const [qty, setQty] = useState(500);
  const [days, setDays] = useState(30);
  const { price, savings, perDay } = planFor(type, qty, days);

  return (
    <div className="calc card">
      <div className="calc-choices">
        <Choice label="Milk Type" value={type} onChange={setType} options={Object.entries(milkNames)} />
        <Choice label="Daily Quantity" value={qty} onChange={setQty} options={[[500, qtyNames[500]], [1000, qtyNames[1000]]]} />
        <Choice label="Duration" value={days} onChange={setDays} options={durations.map((d) => [d, `${d} Days`])} />
      </div>
      <div className="calc-result" aria-live="polite">
        <div>
          <span>Your subscription total</span>
          <strong>{inr(price)}</strong>
          <span>{days} days · {qtyNames[qty]}/day · {milkNames[type]}</span>
        </div>
        <div><span>Your savings</span><b>{inr(savings)}</b></div>
        <div><span>Price per day</span><b>{inr(perDay)}</b></div>
        <Link className="btn" to={`/contact?type=${type}&qty=${qty}&days=${days}`}>Subscribe Now</Link>
      </div>
      <p className="note">Savings compare with the 30-day price multiplied over the same duration.</p>
    </div>
  );
}
