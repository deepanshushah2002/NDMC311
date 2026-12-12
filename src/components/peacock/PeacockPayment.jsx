import PeacockLayout from './PeacockLayout';
import PaymentView from '../common/PaymentView';

const LINKS = [{ to: '/pricing', label: '← Plans', className: 'nav-plans', style: { whiteSpace: 'nowrap' } }];

export default function PeacockPayment() {
  return (
    <PeacockLayout page="payment" links={LINKS} footerLink={false}>
      <section className="pg-hero">
        <div className="hero-badge">Secure checkout</div>
        <h1>Complete your <em>payment</em></h1>
        <p className="lede">Review your plan, then scan the QR code with your UPI app.</p>
      </section>
      <PaymentView />
    </PeacockLayout>
  );
}
