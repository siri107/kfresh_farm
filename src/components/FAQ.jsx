import { faqs } from '../data/content.js';

export default function FAQ({ items = faqs }) {
  return (
    <div className="faq">
      {items.map(([q, a]) => (
        <details key={q} name="faq">
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
