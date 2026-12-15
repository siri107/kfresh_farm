import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import Seo from '../components/Seo.jsx';
import Hero from '../components/Hero.jsx';
import Reveal from '../components/Reveal.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Feature from '../components/Feature.jsx';
import SubscriptionCalculator from '../components/SubscriptionCalculator.jsx';
import FAQ from '../components/FAQ.jsx';
import CTA from '../components/CTA.jsx';
import useMotionLevel from '../components/useMotionLevel.js';
import { config } from '../config.js';
import { faqs, products } from '../data/content.js';
import pasture from '../assets/images/pasture.webp';
import jar from '../assets/images/ghee-jar.webp';
import curdBowl from '../assets/images/curd-bowl.webp';
import farm from '../assets/images/step-farm.webp';
import quality from '../assets/images/step-quality.webp';
import pack from '../assets/images/step-pack.webp';
import delivery from '../assets/images/step-delivery.webp';
import home from '../assets/images/step-home.webp';

const benefits = [
  ['🌾', 'Farm-first approach', 'Our work starts with the farm, the fodder and the herd.'],
  ['🐄', 'Animal care', 'Mindful, everyday attention to our cattle.'],
  ['✓', 'Quality focus', 'Care taken over milk from collection to delivery.'],
  ['⏱', 'Daily convenience', 'Delivery plans that fit your household routine.'],
];

const journey = [
  [farm, 'Our Farm'], [pasture, 'Animal Care'], [quality, 'Collection & Quality Checks'],
  [pack, 'Packaging'], [delivery, 'Delivery'], [home, 'Your Home'],
];

function Intro() {
  const ref = useRef(null);
  const k = useMotionLevel();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const bgY = useTransform(p, [0, 1], [-35 * k, 35 * k]);
  const enterX = useTransform(p, [0, 0.4], [-90 * k, 0]);

  return (
    <section className="section" ref={ref}>
      <div className="wrap split">
        <div className="farm-scene">
          <motion.img className="bg" src={pasture} alt="Cattle grazing in a green pasture" loading="lazy" style={{ x: enterX, y: bgY, scale: 1.2 }} />
        </div>
        <Reveal>
          <h2>Goodness That Begins at the Farm.</h2>
          <p>Vajra Farms is built around a simple idea: good dairy starts with well-kept cattle, sound fodder and people who take the work personally.</p>
          <p>We put the farm first, pay attention to quality at each step, and aim to earn your family&apos;s trust with every delivery.</p>
          <Link className="btn outline" to="/our-story">Our Story</Link>
        </Reveal>
      </div>
    </section>
  );
}

function Journey() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] });
  const line = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  return (
    <section className="section">
      <div className="wrap">
        <header className="head"><span className="eyebrow">Farm to Home</span><h2>A Journey of Care</h2></header>
        <div className="journey" ref={ref}>
          <motion.i className="journey-line" style={{ '--p': line }} />
          <ol>
            {journey.map(([img, label], i) => (
              <li key={label}>
                <Reveal delay={i * 0.08}>
                  <img src={img} alt={label} loading="lazy" width="130" height="130" />
                  <span>{i + 1}. {label}</span>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Seo title="Fresh Farm Dairy Delivered" description="Cow and buffalo milk, ghee and pot curd from Vajra Farms, delivered from farm to home." />
      <Hero />
      <Intro />

      <section className="section soft">
        <div className="wrap">
          <header className="head"><span className="eyebrow">Our Products</span><h2>Pure &amp; Wholesome Dairy</h2></header>
          <div className="grid four">{products.map((p, i) => <ProductCard key={p.id} product={p} delay={i * 0.08} />)}</div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <header className="head"><span className="eyebrow">Why Choose Vajra Farms?</span><h2>More Than Dairy. A Promise of Care.</h2></header>
          <div className="grid four">
            {benefits.map(([icon, title, text], i) => (
              <Reveal key={title} delay={i * 0.08} className="benefit">
                <span aria-hidden="true">{icon}</span><h3>{title}</h3><p>{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Feature img={jar} alt="Jar of golden ghee" title="Golden, Traditional Ghee" text="Cow or buffalo ghee for cooking, festivals and the everyday spoonful on hot rice." to="/contact" cta="Enquire About Ghee" />
      <Journey />
      <Feature img={curdBowl} alt="Curd in a clay bowl" title="Pot Curd, the Traditional Way" text="Enjoy it with rice, churn it into buttermilk or serve it alongside a meal." to="/contact" cta="Enquire About Curd" from="below" flip />

      <section className="section soft">
        <div className="wrap">
          <header className="head"><span className="eyebrow">Subscriptions</span><h2>Build Your Daily Milk Plan</h2></header>
          <SubscriptionCalculator />
          <p className="center"><Link to="/pricing">See the complete pricing →</Link></p>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid two">
          <Reveal className="card serve">
            <h2>For Households</h2>
            <p>Daily milk delivery with 30, 60 and 90-day subscription options.</p>
            {config.showTrial && <p><b>Ask about our 3-day trial.</b></p>}
            <Link className="btn" to="/pricing">Explore Plans</Link>
          </Reveal>
          <Reveal className="card serve dark" delay={0.1}>
            <h2>For Businesses</h2>
            <p>Bulk dairy supply for hotels, restaurants, sweet shops and cafes, subject to availability.</p>
            <Link className="btn light" to="/contact">Contact Us</Link>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid two">
          <Reveal>
            <h2>Our Service Commitment</h2>
            <p>We want you to know what you are ordering, what it costs and how to reach us. If something is not right with a delivery, call us and tell us.</p>
            <p>Customer of Vajra Farms? We would be glad to hear your feedback.</p>
            <Link className="btn outline" to="/contact">Share Feedback</Link>
          </Reveal>
          <Reveal><h2>Frequently Asked Questions</h2><FAQ items={faqs.slice(0, 3)} /></Reveal>
        </div>
      </section>

      <CTA title="Bring Farm-Fresh Goodness to Your Home." actions={[['/pricing', 'Start Delivery'], ['/contact', 'Contact Us']]} />
    </>
  );
}
