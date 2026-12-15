import Seo from '../components/Seo.jsx';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import CTA from '../components/CTA.jsx';
import pasture from '../assets/images/pasture.webp';

// Add real photos: import them here and set the `photo` field.
const team = [
  { name: 'Swetha Balasani', role: 'Managing Partner', text: 'Operations, quality standards, and grower relationships across the farm network.', photo: null },
  { name: 'Anusha Margana', role: 'Partner', text: 'Distribution, business development, and market expansion across Khammam region.', photo: null },
];
const breeds = [
  { name: 'Kankrej', themes: ['Strength', 'Resilience', 'Traditional dairy farming', 'Heritage', 'Animal well-being'], photo: null },
  { name: 'Sahiwal', themes: ['Adaptability', 'Calm temperament', 'Traditional farm value', 'Mindful animal care'], photo: null },
];

function Photo({ src, label }) {
  return src
    ? <img className="photo-box" src={src} alt={label} loading="lazy" />
    : <div className="photo-box placeholder" role="img" aria-label={`${label} photo coming soon`}><b>{label}</b><span>Photo coming soon</span></div>;
}

export default function Story() {
  return (
    <>
      <Seo title="Our Story and Team" description="Meet the people behind Vajra Farms and our Kankrej and Sahiwal cattle." />
      <PageHero title="Built by People Who Keep Purity Personal." img={pasture} alt="Cattle grazing on green pasture" />
      <section className="section">
        <div className="wrap">
          <header className="head"><h2>Meet Our Team</h2></header>
          <div className="grid two narrow">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.12} className="card person">
                <Photo src={m.photo} label={m.name} />
                <h3>{m.name}</h3><p className="role">{m.role}</p><p>{m.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section soft">
        <div className="wrap">
          <header className="head"><span className="eyebrow">Our Farm Family</span><h2>Every Great Farm Has a Family.</h2></header>
          {breeds.map((b, i) => (
            <div key={b.name} className={`split breed ${i % 2 ? 'flip' : ''}`}>
              <Reveal x={i % 2 ? 60 : -60} y={0}><Photo src={b.photo} label={`${b.name} cattle`} /></Reveal>
              <Reveal delay={0.15}>
                <h3>{b.name} Breed</h3>
                <ul className="ticks">{b.themes.map((t) => <li key={t}>{t}</li>)}</ul>
              </Reveal>
            </div>
          ))}
        </div>
      </section>
      <CTA title="Get to Know the Goodness Behind Vajra Farms." actions={[['/quality', 'Explore Quality'], ['/contact', 'Contact Us']]} />
    </>
  );
}
