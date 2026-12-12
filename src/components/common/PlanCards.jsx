import { useNavigate } from 'react-router-dom';
import { FEATURES, PLANS, perMonth, periodLabel, rupees, saving, savingPct } from '../../data/plans';
import AnimatedPrice from './AnimatedPrice';

/** The three plan cards. Same markup/classes in the Classic, Fun and Peacock interfaces. */
export default function PlanCards() {
  const navigate = useNavigate();
  return (
    <section id="plans" className="plans-grid" aria-label="Pricing plans">
      {PLANS.map((p) => (
        <article key={p.id} className={'card plan-card' + (p.featured ? ' featured' : '')}>
          <span className={'plan-tag' + (p.tag ? '' : ' is-empty')}>{p.tag || 'Flexible'}</span>
          <h2 className="plan-name">{p.name}</h2>
          <div className="plan-price">
            <AnimatedPrice value={p.price} />
            <span className="per">{periodLabel(p)}</span>
          </div>
          <p className="plan-meta">
            {p.months === 1 ? (
              'Billed every month. Cancel anytime.'
            ) : (
              <>
                Just <b>{rupees(perMonth(p))}</b>/month &middot; save <b>{rupees(saving(p))}</b> ({savingPct(p)}%)
              </>
            )}
          </p>
          <ul className="plan-features">
            {FEATURES.map((f) => <li key={f}>{f}</li>)}
          </ul>
          <button
            className={'btn ' + (p.featured ? 'btn-primary' : 'btn-outline')}
            type="button"
            data-plan={p.id}
            onClick={() => navigate('/payment?plan=' + encodeURIComponent(p.id))}
          >
            Choose {p.name}
          </button>
        </article>
      ))}
    </section>
  );
}
