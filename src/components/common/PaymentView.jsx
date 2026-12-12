import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FEATURES, findPlan, rupees } from '../../data/plans';

/** Checkout body (QR + order summary). Shared by every interface; only the outer layout differs. */
export default function PaymentView({ backTo = '/pricing' }) {
  const [params] = useSearchParams();
  const plan = findPlan(params.get('plan'));
  const [qrOk, setQrOk] = useState(false);

  useEffect(() => { setQrOk(false); }, [plan && plan.id]);

  return (
    <>
      <div id="paymentError" className="payment-error" role="alert" hidden={!!plan}>
        {!plan && 'That plan was not found. Please return to pricing and choose a plan.'}
      </div>

      <section className="payment-layout" aria-label="Payment details">
        <article className="card payment-qr-card">
          <div className="payment-section-heading">
            <span className="payment-step">01</span>
            <div>
              <h2>Scan to pay</h2>
              <p>Use any supported UPI app to scan the QR code.</p>
            </div>
          </div>
          <div className="payment-qr-frame">
            <div className="payment-qr-placeholder" id="qrPlaceholder" hidden={qrOk}>
              <span className="qr-placeholder-icon" aria-hidden="true">QR</span>
              <strong>QR image goes here</strong>
              <span>Add this plan's QR as <code id="qrFileName">{plan ? plan.qrImage : 'payment-assets/<plan>-qr.png'}</code></span>
            </div>
            {plan && (
              <img
                id="paymentQr"
                key={plan.id}
                src={'/' + plan.qrImage}
                alt={'Scan this QR code to pay ' + rupees(plan.price) + ' for the ' + plan.name + ' plan'}
                hidden={!qrOk}
                onLoad={(e) => setQrOk(e.currentTarget.naturalWidth > 0)}
                onError={() => setQrOk(false)}
              />
            )}
          </div>
          <p className="payment-secure-note"><span aria-hidden="true">🔒</span> Check the amount before confirming in your UPI app.</p>
        </article>

        <article className="card payment-summary-card">
          <div className="payment-section-heading">
            <span className="payment-step">02</span>
            <div>
              <h2>Order summary</h2>
              <p>Your selected NDMC Analytics Studio plan.</p>
            </div>
          </div>
          <div className="payment-plan-summary">
            <div>
              <span className="payment-plan-label">Selected plan</span>
              <h3 id="paymentPlanName">{plan ? plan.name : 'No plan selected'}</h3>
              <p id="paymentPlanPeriod" className="payment-plan-period">
                {plan ? (plan.months === 1 ? 'Billed once for 1 month' : 'Billed once for ' + plan.months + ' months') : ''}
              </p>
            </div>
            <strong id="paymentPlanPrice" className="payment-plan-price">{plan ? rupees(plan.price) : ''}</strong>
          </div>
          <ul id="paymentFeatures" className="payment-features">
            {plan && FEATURES.map((f) => <li key={f}>{f}</li>)}
          </ul>
          <p className="payment-account-note">After you pay, keep your transaction reference and contact the administrator to verify payment and enable access.</p>
          <div className="payment-review-note">
            <strong>After payment</strong>
            <p>Keep your transaction reference. An administrator must verify the payment and enable your tool access.</p>
          </div>
          <Link className="payment-back-link" to={backTo}>← Choose a different plan</Link>
        </article>
      </section>
    </>
  );
}
