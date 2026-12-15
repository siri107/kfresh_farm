import { Link } from 'react-router-dom';
import Reveal from './Reveal.jsx';

export default function ProductCard({ product, delay }) {
  return (
    <Reveal delay={delay}>
      <article className="card product-card">
        <div className="photo"><img src={product.img} alt={product.name} width="603" height="261" loading="lazy" /></div>
        <h3>{product.name}</h3>
        <p>{product.short}</p>
        <Link className="btn small" to={`/products#${product.id}`}>Explore Product →</Link>
      </article>
    </Reveal>
  );
}
