import Seo from '../components/Seo.jsx';
import PageHero from '../components/PageHero.jsx';
import SubscriptionCalculator from '../components/SubscriptionCalculator.jsx';
import PriceTables from '../components/PriceTables.jsx';
import FAQ from '../components/FAQ.jsx';

export default function Pricing() {
  return (
    <>
      <Seo title="Milk Subscription Pricing" description="Cow and buffalo milk subscription prices for 30, 60 and 90 days, 500 ml or 1 litre a day." />
      <PageHero title="Choose the Delivery Plan That Fits Your Routine." text="Choose cow milk or buffalo milk, select your quantity, and keep your mornings consistent." />
      <section className="wrap"><SubscriptionCalculator /></section>
      <section className="section"><div className="wrap"><header className="head"><h2>All Plans</h2></header><PriceTables /></div></section>
      <section className="section soft"><div className="wrap narrow"><header className="head"><h2>Questions About Plans</h2></header><FAQ /></div></section>
    </>
  );
}
