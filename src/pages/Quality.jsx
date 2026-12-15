import { useState } from 'react';
import Seo from '../components/Seo.jsx';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import CTA from '../components/CTA.jsx';
import Silage from '../components/Silage.jsx';
import quality from '../assets/images/milk-pour.webp';

// Screening checks follow FSSAI's DART guide: https://eatrightindia.gov.in/dart/
const checks = [
  ['💧', 'Water dilution', 'Added water thins milk and changes what you pay for.', 'Place a drop on a polished, slanted surface. Pure milk stays or flows slowly and leaves a white trail; milk with added water tends to run off with no mark.'],
  ['🫧', 'Detergent adulteration', 'Detergent is not a food ingredient and should never be in milk.', 'Shake equal amounts of milk and water. Dense lather points to possible detergent; a very thin layer of foam is normal.'],
  ['🧪', 'Urea adulteration', 'Milk contains a little natural urea; extra urea is an adulterant.', 'Reliable confirmation needs a test strip kit or a food laboratory. Smell or appearance cannot tell you.'],
  ['🌽', 'Starch or thickeners', 'Starch can be used to make diluted milk look thicker.', 'A drop or two of iodine solution turning a sample blue indicates starch. It does not detect other thickeners. Discard the tested sample.'],
  ['⚗️', 'Synthetic milk', 'An imitation made to look like milk.', 'A soapy feel between the fingers or yellowing on heating are warning signs. Do not taste suspect milk. Have it tested by a laboratory.'],
];

function Check({ icon, title, summary, detail }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="card check">
      <span aria-hidden="true">{icon}</span>
      <h3>{title}</h3>
      <p>{summary}</p>
      <button className="link" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Hide details' : 'How it is screened'}</button>
      {open && <p className="detail">{detail}</p>}
    </article>
  );
}

export default function Quality() {
  return (
    <>
      <Seo title="Milk Quality and Farm Practices" description="Milk adulteration awareness, screening checks and how silage is made." />
      <PageHero title="Naturally Pure. Traditionally Strong." text="Quality matters at every step, from the fodder to your doorstep." />
      <section className="section soft">
        <div className="wrap split">
          <img className="rounded product-photo" src={quality} alt="Milk being poured into a steel can" />
          <div><h2>Quality Begins Before the First Drop.</h2><p>Discover the practices and care behind the Vajra Farms dairy journey.</p></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <header className="head"><span className="eyebrow">Know your milk</span><h2>Five Things to Watch For</h2></header>
          <p className="notice"><b>Educational screening only.</b> Home checks can raise a warning but cannot prove that milk is pure or safe. No visible reaction is not a guarantee. Confirm any concern with an accredited food laboratory, and do not drink a tested sample.</p>
          <div className="grid three">
            {checks.map(([icon, title, summary, detail], i) => (
              <Reveal key={title} delay={(i % 3) * 0.08}><Check {...{ icon, title, summary, detail }} /></Reveal>
            ))}
          </div>
          <p className="note center">Reference: <a href="https://eatrightindia.gov.in/dart/" target="_blank" rel="noreferrer">FSSAI DART guide to rapid food tests</a></p>
        </div>
      </section>

      <Silage />
      <CTA title="Care That Goes Into Every Delivery." actions={[['/products', 'Explore Our Products']]} />
    </>
  );
}
