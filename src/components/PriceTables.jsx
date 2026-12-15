import { durations, inr, milkNames, planFor, qtyNames } from '../data/content.js';
import Reveal from './Reveal.jsx';

export default function PriceTables() {
  return (
    <div className="grid two">
      {['cow', 'buffalo'].map((type) => (
        <Reveal key={type} className="card price-card">
          <h3>{milkNames[type]}</h3>
          <table>
            <thead><tr><th scope="col">Plan</th><th scope="col">{qtyNames[500]}</th><th scope="col">{qtyNames[1000]}</th></tr></thead>
            <tbody>
              {durations.map((d) => (
                <tr key={d}>
                  <th scope="row">{d} Days{d === 90 && <small>Lowest per day</small>}</th>
                  {[500, 1000].map((q) => {
                    const plan = planFor(type, q, d);
                    return <td key={q}>{inr(plan.price)}{plan.savings > 0 && <small>Save {inr(plan.savings)}</small>}</td>;
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      ))}
    </div>
  );
}
