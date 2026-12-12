import { useMemo } from 'react';
import InlineStyles from '../common/InlineStyles';
import Footer from '../common/Footer';
import BgScene from './BgScene';
import ClassicNav from './ClassicNav';

import toolCss from '../../styles/classic-tool.css?inline';
import pricingCss from '../../styles/classic-pricing.css?inline';
import paymentCss from '../../styles/classic-payment.css?inline';
import cartoonCss from '../../styles/cartoon-theme.css?inline';
import extrasCss from '../../styles/classic-extras.css?inline';
import promoCss from '../../styles/promo.css?inline';

const SHEETS = {
  tool: [toolCss, cartoonCss, extrasCss, promoCss],
  pricing: [toolCss, pricingCss, cartoonCss, extrasCss, promoCss],
  payment: [paymentCss, cartoonCss, extrasCss],
};

/** Shared page frame for the Classic and Fun interfaces (the Fun skin is just a data attribute on <html>). */
export default function ClassicLayout({ page, links, navLabel, status = false, runners = true, footerLink = true, bodyClass, children }) {
  const sheets = useMemo(() => SHEETS[page], [page]);
  return (
    <div className={bodyClass}>
      <InlineStyles sheets={sheets} />
      <div className="cursor-spotlight" id="cursorSpotlight" aria-hidden="true" />
      <BgScene runners={runners} />
      <ClassicNav links={links} label={navLabel} status={status} />
      {children}
      <Footer withLink={footerLink} />
    </div>
  );
}
