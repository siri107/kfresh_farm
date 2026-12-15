import Seo from '../components/Seo.jsx';
import PageHero from '../components/PageHero.jsx';
import ContactForm from '../components/ContactForm.jsx';
import { config } from '../config.js';
import { contact, tel } from '../data/content.js';
import glass from '../assets/images/milk-glass.webp';

export default function Contact() {
  return (
    <>
      <Seo title="Contact Us" description="Call or email Vajra Farms in Khammam District to set up dairy delivery." />
      <PageHero title="Let's Bring Freshness to Your Doorstep." text="Share your daily requirement and we'll help you choose the right delivery setup for your home." />
      <section className="section">
        <div className="wrap grid two top">
          <div>
            <img className="rounded" src={glass} alt="A glass of fresh milk" width="603" height="261" />
            <address className="details">
              <h2>Talk to Us</h2>
              <p><b>Location</b><br />{contact.location}</p>
              <p><b>Phone</b><br />{contact.phones.map((p) => <a key={p} href={tel(p)}>{p}</a>)}</p>
              <p><b>Email</b><br /><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
              {config.mapUrl && <a className="btn outline" href={config.mapUrl} target="_blank" rel="noreferrer">Open Map</a>}
            </address>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
