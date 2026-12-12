import ClassicLayout from './ClassicLayout';
import PlanCards from '../common/PlanCards';
import usePageEffects from '../../hooks/usePageEffects';

const LINKS = [
  { to: '/', label: '← Open the tool', className: 'nav-back' },
  { href: '#plans', label: 'Plans' },
];

export default function ClassicPricing() {
  usePageEffects();
  return (
    <ClassicLayout page="pricing" links={LINKS}>
      <main className="wrap">
        <section className="pricing-hero">
          <div className="hero-badge">Plans &amp; Pricing</div>
          <h1 className="hero-title">Simple pricing for <span className="gradient-text">NDMC 311 Analytics Studio</span></h1>
          <p className="hero-subtitle">Pick the plan that fits. Every plan includes the full tool &mdash; the longer you commit, the more you save.</p>
        </section>
        <PlanCards />
        <p className="pricing-note">All prices are in Indian Rupees (₹). Choose a plan to continue to payment.</p>
      </main>
    </ClassicLayout>
  );
}
