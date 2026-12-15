import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import useMotionLevel from './useMotionLevel.js';
import bottle from '../assets/images/hero-bottle.webp';
import field from '../assets/images/hero-field.webp';

export default function Hero() {
  const ref = useRef(null);
  const k = useMotionLevel();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 22 });
  const x = useTransform(p, [0, 1], [0, -70 * k]);
  const y = useTransform(p, [0, 1], [0, 80 * k]);
  const rotate = useTransform(p, [0, 1], [0, -12 * k]);
  const scale = useTransform(p, [0, 1], [1, 1 + 0.1 * k]);
  const bgY = useTransform(p, [0, 1], [0, 60 * k]);

  return (
    <section className="hero" ref={ref}>
      <motion.img className="hero-field" src={field} alt="" style={{ y: bgY }} />
      <div className="wrap hero-grid">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <h1>Pure Goodness.<br /><em>Delivered Fresh.</em></h1>
          <p className="lead">Bringing the goodness of fresh dairy from our farm to your family&apos;s everyday life.</p>
          <div className="actions">
            <Link to="/products" className="btn">Explore Our Products →</Link>
            <Link to="/pricing" className="btn outline">View Subscription Plans</Link>
          </div>
          <ul className="chips">
            <li>Fresh dairy</li><li>Farm-to-home</li><li>Quality-focused</li><li>Daily convenience</li>
          </ul>
        </motion.div>
        <div className="hero-stage">
          <motion.div className="hero-product" initial={{ opacity: 0, x: 120 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease: 'easeOut' }}>
            <motion.div style={{ x, y, rotate, scale }}>
              <motion.div animate={k ? { y: [0, -14, 0] } : { y: 0 }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
                <img className="bottle" src={bottle} alt="Glass bottle of Vajra Farms milk with a milk splash" width="750" height="900" fetchPriority="high" />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
