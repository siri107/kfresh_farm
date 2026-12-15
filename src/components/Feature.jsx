import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import useMotionLevel from './useMotionLevel.js';
import Reveal from './Reveal.jsx';

// Scroll scene: the product slides ('side') or rises ('below') into view.
export default function Feature({ img, alt, title, text, to, cta, from = 'side', flip }) {
  const ref = useRef(null);
  const k = useMotionLevel();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const side = from === 'side';
  const x = useTransform(p, [0, 1], [side ? 180 * k : 0, 0]);
  const y = useTransform(p, [0, 1], [side ? 0 : 130 * k, 0]);
  const rotate = useTransform(p, [0, 1], [side ? 12 * k : 0, 0]);
  const scale = useTransform(p, [0, 1], [1 - 0.18 * (k ? 1 : 0), 1]);
  const opacity = useTransform(p, [0, 0.6], [k ? 0.15 : 1, 1]);

  return (
    <section className="section feature" ref={ref}>
      <div className={`wrap split ${flip ? 'flip' : ''}`}>
        <Reveal>
          <h2>{title}</h2>
          <p>{text}</p>
          <Link className="btn" to={to}>{cta}</Link>
        </Reveal>
        <div className="feature-art">
          <motion.img src={img} alt={alt} loading="lazy" style={{ x, y, rotate, scale, opacity }} />
        </div>
      </div>
    </section>
  );
}
