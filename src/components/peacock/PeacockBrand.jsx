import { Link } from 'react-router-dom';

export default function PeacockBrand({ className = 'brand', style, name = true }) {
  return (
    <Link to="/" className={className} style={style} aria-label="PEACOCK">
      <svg viewBox="0 0 26 34" aria-hidden="true">
        <ellipse cx="13" cy="12" rx="12" ry="11" fill="#B8862A" />
        <ellipse cx="13" cy="12" rx="8" ry="7.4" fill="#0E7A5F" />
        <ellipse cx="13" cy="12" rx="4" ry="3.9" fill="#1F55A8" />
        <rect x="12.3" y="22" width="1.4" height="12" rx=".7" fill="#10201F" />
      </svg>
      {name && <span className="brand-name">PEACOCK</span>}
    </Link>
  );
}
