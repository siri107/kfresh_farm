import { Link } from 'react-router-dom';
import { contact, nav, products, tel } from '../data/content.js';
import { config } from '../config.js';

const logo = `${import.meta.env.BASE_URL}logo.webp`;

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <img src={logo} alt="Vajra Farms" width="110" height="85" loading="lazy" />
          <p className="tagline">Naturally Pure. Traditionally Strong.</p>
          <p>Farm-to-home dairy from Khammam District, for households and businesses.</p>
        </div>
        <div>
          <h3>Quick Links</h3>
          {nav.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
        </div>
        <div>
          <h3>Our Products</h3>
          {products.map((p) => <Link key={p.id} to={`/products#${p.id}`}>{p.name}</Link>)}
        </div>
        <address>
          <h3>Contact Us</h3>
          {contact.phones.map((p) => <a key={p} href={tel(p)}>{p}</a>)}
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <span>{contact.location}</span>
          {config.social.map((s) => <a key={s.url} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>)}
        </address>
      </div>
      <div className="wrap footer-base">
        <span>© {new Date().getFullYear()} Vajra Farms. All rights reserved.</span>
        <span><Link to="/privacy">Privacy Policy</Link> · <Link to="/terms">Terms &amp; Conditions</Link></span>
      </div>
    </footer>
  );
}
