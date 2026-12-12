import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FEATURES, PLANS, SHOW_PLANS_POPUP_ON_LOAD, perMonth, rupees, saving } from '../../data/plans';

void FEATURES;

/** "Unlock NDMC 311 Analytics Studio" popup (ported from promo.js). Disabled on load, like the original. */
export default function PlansPopup() {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  const closeRef = useRef(null);
  const lastFocus = useRef(null);
  const dialogRef = useRef(null);
  const navigate = useNavigate();
  const reduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const openModal = useCallback(() => {
    lastFocus.current = document.activeElement;
    setShown(true);
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => { setOpen(true); closeRef.current && closeRef.current.focus(); });
  }, []);

  const closeModal = useCallback(() => {
    setOpen(false);
    document.body.style.overflow = '';
    window.setTimeout(() => setShown(false), reduced ? 0 : 250);
    if (lastFocus.current && lastFocus.current.focus) lastFocus.current.focus();
  }, [reduced]);

  useEffect(() => {
    if (!SHOW_PLANS_POPUP_ON_LOAD) return undefined;
    const t = window.setTimeout(openModal, 400);
    return () => window.clearTimeout(t);
  }, [openModal]);

  useEffect(() => {
    if (!shown) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') { closeModal(); return; }
      if (e.key === 'Tab' && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll('button, a[href]');
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [shown, closeModal]);

  if (!shown) return null;

  return (
    <div
      className={'modal-backdrop' + (open ? ' open' : '')}
      id="promoModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="promoTitle"
      onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
    >
      <div className="modal" ref={dialogRef}>
        <button className="modal-close" id="promoClose" type="button" aria-label="Close" ref={closeRef} onClick={closeModal}>&times;</button>
        <span className="modal-badge">Get full access</span>
        <h2 id="promoTitle">Unlock NDMC 311 Analytics Studio</h2>
        <p className="lead">Dashboards, officer-wise reports and Excel exports in a few clicks. Choose a plan:</p>
        <div className="promo-list">
          {PLANS.map((p) => (
            <div key={p.id} className={'promo-row' + (p.featured ? ' featured' : '')}>
              <div className="promo-info">
                <strong>{p.name}</strong>
                <span>{p.months === 1 ? 'Pay monthly' : rupees(perMonth(p)) + '/month · save ' + rupees(saving(p))}</span>
              </div>
              <div className="promo-right">
                <span className="promo-price">{rupees(p.price)}</span>
                <button
                  className={'btn ' + (p.featured ? 'btn-primary' : 'btn-outline')}
                  type="button"
                  onClick={() => { closeModal(); navigate('/payment?plan=' + encodeURIComponent(p.id)); }}
                >
                  Choose
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="modal-actions">
          <Link className="modal-later" to="/pricing" onClick={closeModal}>See full plan details</Link>
          <button className="modal-later" id="promoLater" type="button" onClick={closeModal}>Maybe later</button>
        </div>
      </div>
    </div>
  );
}
