import ClassicLayout from './ClassicLayout';
import PaymentView from '../common/PaymentView';

const LINKS = [{ to: '/pricing', label: 'Back to plans', className: 'nav-pricing' }];

export default function ClassicPayment() {
  return (
    <ClassicLayout page="payment" links={LINKS} navLabel="Payment navigation" runners={false} footerLink={false} bodyClass="payment-page">
      <main className="wrap payment-wrap">
        <section className="pricing-hero payment-hero">
          <div className="hero-badge">Secure checkout</div>
          <h1 className="hero-title">Complete your <span className="gradient-text">payment</span></h1>
          <p className="hero-subtitle">Review your plan, then scan the QR code with your UPI app.</p>
        </section>
        <PaymentView />
      </main>
    </ClassicLayout>
  );
}
