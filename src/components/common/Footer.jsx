import { memo } from 'react';

function Footer({ withLink = true }) {
  return (
    <footer className="modern-footer">
      <div className="footer-wrap">
        <div className="footer-brand">
          <span className="footer-dot" />
          <span>NDMC 311 Grievance Intelligence &amp; Reporting System</span>
        </div>
        <div className="made-by">
          Designed &amp; built by{' '}
          {withLink ? (
            <a href="https://deepanshushah.vercel.app" target="_blank" rel="noopener noreferrer" className="creator-badge">
              <strong>Deepanshu Shah</strong>
              <span className="creator-arrow">&rarr;</span>
            </a>
          ) : (
            <strong>Deepanshu Shah</strong>
          )}
        </div>
      </div>
    </footer>
  );
}

export default memo(Footer);
