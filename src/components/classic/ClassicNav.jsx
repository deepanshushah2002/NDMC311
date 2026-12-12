import { memo } from 'react';
import { Link } from 'react-router-dom';
import { useUi } from '../../context/UiContext';
import UiSwitch from '../common/UiSwitch';

function Logo() {
  return (
    <div className="brand-logo-3d" aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="logo-svg">
        <defs>
          <linearGradient id="logoGrad" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3b82f6" />
            <stop offset="0.5" stopColor="#6366f1" />
            <stop offset="1" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="28" height="28" rx="8" fill="url(#logoGrad)" />
        <path d="M9 16L14 21L23 11" stroke="white" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

/** links: [{ to?: '/route', href?: '#anchor', label, className? }] */
function ClassicNav({ links, label = 'Primary', status = false }) {
  const { toggleTheme, theme } = useUi();
  return (
    <header className="navbar-wrapper">
      <nav className="navbar" aria-label={label}>
        <Link to="/" className="nav-brand" style={{ textDecoration: 'none', color: 'inherit' }}>
          <Logo />
          <div className="brand-text">
            <span className="brand-title">NDMC 311</span>
            <span className="brand-tag">Analytics Studio</span>
          </div>
        </Link>

        <div className="nav-links">
          {links.map((l) =>
            l.to ? (
              <Link key={l.label} to={l.to} className={'nav-link ' + (l.className || '')}>{l.label}</Link>
            ) : (
              <a key={l.label} href={l.href} className={'nav-link ' + (l.className || '')}>{l.label}</a>
            )
          )}
        </div>

        <div className="nav-actions">
          <button
            className="theme-toggle-btn"
            id="themeToggleBtn"
            type="button"
            title="Toggle Dark/Light Mode"
            aria-label="Toggle theme"
            aria-pressed={theme === 'dark'}
            onClick={toggleTheme}
          >
            <span className="theme-icon sun-icon" aria-hidden="true">☀️</span>
            <span className="theme-icon moon-icon" aria-hidden="true">🌙</span>
          </button>
          <UiSwitch />
          {status && (
            <div className="nav-status">
              <span className="status-dot" />
              <span className="status-text">Ready</span>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

export default memo(ClassicNav);
