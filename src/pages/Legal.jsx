import Seo from '../components/Seo.jsx';
import PageHero from '../components/PageHero.jsx';
import { contact } from '../data/content.js';

export default function Legal({ title }) {
  return (
    <>
      <Seo title={title} description={`${title} for Vajra Farms.`} />
      <PageHero title={title} text="This page is being prepared.">
        <p>For questions, write to <a href={`mailto:${contact.email}`}>{contact.email}</a>.</p>
      </PageHero>
    </>
  );
}
