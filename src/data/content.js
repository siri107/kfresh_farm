import glass from '../assets/images/milk-glass.webp';
import pour from '../assets/images/milk-pour.webp';
import ghee from '../assets/images/ghee-card.webp';
import curd from '../assets/images/curd-card.webp';

export const contact = {
  location: 'Khammam District, Telangana, India',
  phones: ['+91 96521 74999', '+91 96522 17999'],
  email: 'vajrafarms26@gmail.com',
};

export const tel = (p) => `tel:${p.replace(/\s/g, '')}`;

export const nav = [
  ['/', 'Home'],
  ['/products', 'Products'],
  ['/our-story', 'Our Story'],
  ['/quality', 'Quality'],
  ['/pricing', 'Pricing'],
  ['/contact', 'Contact'],
];

export const products = [
  { id: 'desi-cow-milk', name: 'Desi Cow Milk', img: glass, short: 'Fresh milk for your everyday routine.' },
  { id: 'cow-buffalo-milk', name: 'Cow / Buffalo Milk', img: pour, short: 'Two choices, delivered in 500 ml or 1 litre.' },
  { id: 'ghee', name: 'Cow / Buffalo Ghee', img: ghee, short: 'A traditional dairy staple for your kitchen.' },
  { id: 'pot-curd', name: 'Pot Curd', img: curd, short: 'Curd set the traditional way, in a pot.' },
];

// Verified subscription prices (₹). Change only with the owner's approval.
export const prices = {
  cow: { 500: { 30: 1500, 60: 2955, 90: 4410 }, 1000: { 30: 3000, 60: 5910, 90: 8820 } },
  buffalo: { 500: { 30: 1350, 60: 2655, 90: 3960 }, 1000: { 30: 2700, 60: 5310, 90: 7920 } },
};
export const milkNames = { cow: 'Cow Milk', buffalo: 'Buffalo Milk' };
export const qtyNames = { 500: '500 ml', 1000: '1 Liter' };
export const durations = [30, 60, 90];

export const inr = (n) => `₹${n.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;

export function planFor(type, qty, days) {
  const price = prices[type][qty][days];
  return { price, savings: prices[type][qty][30] * (days / 30) - price, perDay: price / days };
}

export const faqs = [
  ['How does the subscription work?', 'Pick a milk type, daily quantity and duration, then send us the enquiry. Our team confirms delivery details and payment with you directly.'],
  ['What milk types are available?', 'Cow milk and buffalo milk.'],
  ['What quantities can I choose?', '500 ml or 1 litre per day on the listed plans, for 30, 60 or 90 days. For other quantities, ask us.'],
  ['What happens after the plan ends?', 'Contact us before your plan ends and we will confirm the options for continuing.'],
  ['How can I contact customer support?', `Call ${contact.phones.join(' or ')}, or email ${contact.email}.`],
];
