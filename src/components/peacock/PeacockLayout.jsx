import InlineStyles from '../common/InlineStyles';
import Footer from '../common/Footer';
import UiSwitch from '../common/UiSwitch';
import PeacockBackdrop from './PeacockBackdrop';
import PeacockBrand from './PeacockBrand';
import { Link } from 'react-router-dom';

import pricingCss from '../../styles/peacock-pricing.css?inline';
import paymentCss from '../../styles/peacock-payment.css?inline';

const SHEETS = { pricing: [pricingCss], payment: [paymentCss] };

/** Frame for the Peacock Pricing and Payment pages. links: [{ to?, href?, label, className? }] */
export default function PeacockLayout({ page, links, footerLink = true, children }) {
  return (
    <div className={page === 'payment' ? 'payment-page' : undefined}>
      <InlineStyles sheets={SHEETS[page]} />
      <PeacockBackdrop />
      <div className="navwrap">
        <nav className="nav" aria-label="Primary">
          <PeacockBrand />
          <div className="nav-links">
            {links.map((l) =>
              l.to ? (
                <Link key={l.label} to={l.to} className={'nav-link ' + (l.className || '')} style={l.style}>{l.label}</Link>
              ) : (
                <a key={l.label} href={l.href} className={'nav-link ' + (l.className || '')}>{l.label}</a>
              )
            )}
          </div>
          <UiSwitch />
        </nav>
      </div>
      <main className="page">{children}</main>
      <Footer withLink={footerLink} />
    </div>
  );
}
