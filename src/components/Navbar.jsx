import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, useScroll } from 'framer-motion';
import { nav } from '../data/content.js';

const logo = `${import.meta.env.BASE_URL}logo.webp`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { pathname } = useLocation();
  const { scrollYProgress } = useScroll();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <header className={`navbar ${solid || open ? 'solid' : ''}`}>
      <div className="nav-inner">
        <Link to="/" className="brand" aria-label="Vajra Farms home">
          <img src={logo} alt="Vajra Farms" width="74" height="57" />
        </Link>
        <nav id="menu" className={open ? 'open' : ''} aria-label="Main">
          {nav.map(([to, label]) => <NavLink key={to} to={to} end>{label}</NavLink>)}
          <NavLink to="/login">Login</NavLink>
        </nav>
        <Link to="/pricing" className="btn small">Subscribe Now</Link>
        <button className="menu-btn" aria-expanded={open} aria-controls="menu" aria-label="Menu" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
    </header>
  );
}
