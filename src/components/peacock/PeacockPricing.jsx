import PeacockLayout from './PeacockLayout';
import PlanCards from '../common/PlanCards';

const LINKS = [
  { to: '/', label: '← Open the tool' },
  { href: '#plans', label: 'Plans', className: 'nav-plans' },
];

export default function PeacockPricing() {
  return (
    <PeacockLayout page="pricing" links={LINKS}>
      <section className="pg-hero">
        <div className="hero-badge">Plans &amp; Pricing</div>
        <h1>Simple pricing for <em>NDMC 311 Analytics Studio</em></h1>
        <p className="lede">Pick the plan that fits. Every plan includes the full tool &mdash; the longer you commit, the more you save.</p>
      </section>
      <PlanCards />
      <p className="pricing-note">All prices are in Indian Rupees (₹). Choose a plan to continue to payment.</p>
    </PeacockLayout>
  );
}
