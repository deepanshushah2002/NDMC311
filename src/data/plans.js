// Plans, features and price helpers (ported from promo.js, values unchanged).
export const BASE_MONTHLY = 199;

export const PLANS = [
  { id: 'monthly', name: '1 Month', months: 1, price: 199, tag: '', qrImage: 'payment-assets/one-month-qr.png' },
  { id: 'half', name: '6 Months', months: 6, price: 999, tag: 'Most popular', featured: true, qrImage: 'payment-assets/six-month-qr.png' },
  { id: 'yearly', name: '1 Year', months: 12, price: 1999, tag: 'Best savings', qrImage: 'payment-assets/one-year-qr.png' },
];

export const FEATURES = [
  'Management dashboard (PDF)',
  'Officer-wise aging report (PDF)',
  'Excel exports incl. pivot lists',
  'Unlimited complaint files',
  'Light & dark themes',
];

const inr = new Intl.NumberFormat('en-IN');
export const rupees = n => '₹' + inr.format(n);
export const perMonth = p => Math.round(p.price / p.months);
export const saving = p => p.months * BASE_MONTHLY - p.price;
export const savingPct = p => Math.round((saving(p) / (p.months * BASE_MONTHLY)) * 100);
export const periodLabel = p => (p.months === 1 ? '/ month' : p.months === 12 ? '/ year' : '/ ' + p.months + ' months');
export const findPlan = id => PLANS.find(p => p.id === id);

// The plans popup exists but is switched off, exactly like the original promo.js (its auto-open line was commented out).
export const SHOW_PLANS_POPUP_ON_LOAD = false;
