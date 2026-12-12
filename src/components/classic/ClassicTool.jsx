import Workflow from '../tool/Workflow';
import useReportEngine from '../../hooks/useReportEngine';
import ClassicLayout from './ClassicLayout';
import PlansPopup from './PlansPopup';

const LINKS = [
  { href: '#uploadSection', label: 'Upload' },
  { href: '#mapCard', label: 'Configure' },
  { href: '#summaryCard', label: 'Summary' },
  { href: '#dashPreviewCard', label: 'Previews' },
  { to: '/pricing', label: 'Plans', className: 'nav-pricing' },
];

export default function ClassicTool() {
  useReportEngine('classic');
  return (
    <ClassicLayout page="tool" links={LINKS} status>
      <main className="wrap">
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">NDMC 311 · Pendency Reporting</div>
          <h1 className="hero-title">
            Complaint Pendency <span className="gradient-text">Report Generator</span>
          </h1>
          <p className="hero-subtitle">
            Turn the raw 311 complaint export into the management dashboard, officer-wise aging report and pivot Excel — in one go.
          </p>
          <div className="hero-features">
            <div className="feature-chip"><span className="chip-icon" aria-hidden="true">⚡</span><span>5-stage aging</span></div>
            <div className="feature-chip"><span className="chip-icon" aria-hidden="true">📊</span><span>Dashboard PDF</span></div>
            <div className="feature-chip"><span className="chip-icon" aria-hidden="true">📑</span><span>Officer-wise pivot Excel</span></div>
          </div>
        </div>
        <div className="hero-3d-wrapper" aria-hidden="true">
          <div className="canvas-glow" />
          <div id="hero3dContainer" className="hero-3d-container">
            <canvas id="hero3dCanvas" />
          </div>
        </div>
      </section>

        <Workflow />
      </main>

      <button className="fab-top" id="backToTopBtn" type="button" aria-label="Back to top" title="Back to top">
        <span className="fab-top-cube" aria-hidden="true">
          <span className="fab-face fab-front">↑</span>
          <span className="fab-face fab-back">⇧</span>
        </span>
      </button>

      <PlansPopup />
    </ClassicLayout>
  );
}
