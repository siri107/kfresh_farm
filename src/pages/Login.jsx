import { Link } from 'react-router-dom';
import Seo from '../components/Seo.jsx';
import PageHero from '../components/PageHero.jsx';
import { config } from '../config.js';

// Sign-in happens on the existing hosted portal; this site stores no credentials.
export default function Login() {
  return (
    <>
      <Seo title="Login" description="Vajra Farms customer and staff portal." />
      <PageHero title="Customer & Staff Portal" text={config.loginUrl ? 'Continue to the secure portal to sign in.' : 'The portal link is being set up. Please contact us for account help.'}>
        <div className="actions">
          {config.loginUrl
            ? <a className="btn" href={config.loginUrl}>Continue to Login →</a>
            : <Link className="btn" to="/contact">Contact Us</Link>}
        </div>
      </PageHero>
    </>
  );
}
