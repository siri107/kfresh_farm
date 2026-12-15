import { Link } from 'react-router-dom';
import Seo from '../components/Seo.jsx';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import CTA from '../components/CTA.jsx';
import { products } from '../data/content.js';

const details = {
  'desi-cow-milk': {
    intro: 'Milk for tea, coffee, cooking or a plain glass at breakfast.',
    points: ['Available on 30, 60 and 90-day plans', '500 ml or 1 litre per day', 'Cow milk plans start at ₹1,500 for 30 days'],
    cta: ['/pricing', 'View Plans'],
  },
  'cow-buffalo-milk': {
    intro: 'Choose the milk your household prefers. Each has its own plan price.',
    points: ['Cow milk: from ₹1,500 for 30 days (500 ml)', 'Buffalo milk: from ₹1,350 for 30 days (500 ml)'],
    cta: ['/pricing', 'View Plans'],
  },
  ghee: {
    intro: 'A traditional dairy product with a warm golden colour, made in cow and buffalo options.',
    points: ['Traditional kitchen staple', 'Ask us for current pack sizes and price'],
    cta: ['/contact', 'Enquire Now'],
  },
  'pot-curd': {
    intro: 'Thick curd associated with the traditional clay pot.',
    points: ['Serve with rice or parathas', 'Churn into buttermilk or lassi', 'Ask us for current pack sizes and price'],
    cta: ['/contact', 'Enquire Now'],
  },
};

export default function Products() {
  return (
    <>
      <Seo title="Our Products" description="Desi cow milk, cow and buffalo milk, ghee and pot curd from Vajra Farms." />
      <PageHero title="Pure & Wholesome Dairy." text="Discover the goodness of dairy products from Vajra Farms." />
      {products.map((p, i) => {
        const d = details[p.id];
        return (
          <section key={p.id} id={p.id} className={`section anchor ${i % 2 ? 'soft' : ''}`}>
            <div className={`wrap split ${i % 2 ? 'flip' : ''}`}>
              <Reveal x={i % 2 ? 40 : -40} y={0}><img className="rounded product-photo" src={p.img} alt={p.name} loading="lazy" width="603" height="261" /></Reveal>
              <Reveal>
                <h2>{p.name}</h2>
                <p>{d.intro}</p>
                <ul className="ticks">{d.points.map((t) => <li key={t}>{t}</li>)}</ul>
                {p.id === 'cow-buffalo-milk' && (
                  <div className="pills links">
                    <Link to="/contact?type=cow&qty=500&days=30">Choose Cow Milk</Link>
                    <Link to="/contact?type=buffalo&qty=500&days=30">Choose Buffalo Milk</Link>
                  </div>
                )}
                <Link className="btn" to={d.cta[0]}>{d.cta[1]}</Link>
              </Reveal>
            </div>
          </section>
        );
      })}
      <CTA title="Not sure what to order?" actions={[['/contact', 'Contact Us'], ['/pricing', 'See Pricing']]} />
    </>
  );
}
