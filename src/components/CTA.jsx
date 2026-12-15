import { Link } from 'react-router-dom';
import herd from '../assets/images/herd-band.webp';

export default function CTA({ title, actions }) {
  return (
    <section className="wrap">
      <div className="cta">
        <img src={herd} alt="" loading="lazy" />
        <div>
          <h2>{title}</h2>
          <div className="actions">
            {actions.map(([to, label], i) => <Link key={to} to={to} className={`btn ${i ? 'ghost' : 'light'}`}>{label}</Link>)}
          </div>
        </div>
      </div>
    </section>
  );
}
