import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Workflow from '../tool/Workflow';
import Footer from '../common/Footer';
import UiSwitch from '../common/UiSwitch';
import InlineStyles from '../common/InlineStyles';
import PeacockBrand from './PeacockBrand';
import { HERO_VIDEO } from './PeacockBackdrop';
import useReportEngine from '../../hooks/useReportEngine';
import toolCss from '../../styles/peacock-tool.css?inline';

const REVEAL_AT = 6.0; // seconds: the fan starts opening and the page text appears
const FAN_OPEN = 7.0;  // seconds: fan fully open, the giant word fades out
const SHEETS = [toolCss];

const d = (n) => ({ '--d': n });

export default function PeacockTool() {
  useReportEngine('peacock');

  const videoRef = useRef(null);
  const replayRef = useRef(() => {});
  const [state, setState] = useState({ playing: false, revealed: false, fanned: false });
  const [showPill, setShowPill] = useState(false);
  const reduce = typeof window !== 'undefined' && !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  // Video-driven reveal (ported 1:1 from the original hero script).
  useEffect(() => {
    const v = videoRef.current;
    let revealed = false, fanned = false, started = false, timer = 0;
    const root = document.documentElement;

    const reveal = () => { if (revealed) return; revealed = true; clearTimeout(timer); setState((s) => ({ ...s, revealed: true })); };
    const fan = () => { if (fanned) return; fanned = true; setState((s) => ({ ...s, fanned: true })); };
    const sample = () => {
      try {
        if (!v.videoWidth) return;
        const c = document.createElement('canvas'); c.width = c.height = 1;
        const x = c.getContext('2d');
        x.drawImage(v, v.videoWidth * 0.94, v.videoHeight * 0.12, v.videoWidth * 0.04, v.videoHeight * 0.04, 0, 0, 1, 1);
        const px = x.getImageData(0, 0, 1, 1).data;
        root.style.setProperty('--bg', 'rgb(' + px[0] + ',' + px[1] + ',' + px[2] + ')');
        root.style.setProperty('--ghost', 'rgb(' + Math.round(px[0] * 0.8) + ',' + Math.round(px[1] * 0.8) + ',' + Math.round(px[2] * 0.8) + ')');
      } catch (e) { /* cross-origin frame: keep the default colours */ }
    };
    const start = () => {
      if (started) return; started = true; v.muted = true;
      const p = v.play();
      if (p && p.then) p.then(() => setShowPill(false)).catch(() => setShowPill(true));
    };
    const jumpToEnd = () => {
      v.pause();
      const go = () => {
        v.addEventListener('seeked', () => { reveal(); fan(); }, { once: true });
        v.currentTime = Math.max((v.duration || 8) - 0.05, 0);
      };
      if (v.readyState >= 1) go(); else v.addEventListener('loadedmetadata', go, { once: true });
    };
    const onPlaying = () => { setState((s) => ({ ...s, playing: true })); setShowPill(false); };
    const onTime = () => { if (v.currentTime >= REVEAL_AT) reveal(); if (v.currentTime >= FAN_OPEN) fan(); };
    const onEnded = () => { reveal(); fan(); };
    const onError = () => { reveal(); setState((s) => ({ ...s, playing: true })); };
    const onLoaded = () => { sample(); if (reduce) jumpToEnd(); else start(); };

    v.muted = true;
    v.addEventListener('playing', onPlaying);
    v.addEventListener('timeupdate', onTime);
    v.addEventListener('ended', onEnded);
    v.addEventListener('error', onError);
    v.addEventListener('loadeddata', onLoaded);
    if (v.readyState >= 2) onLoaded();

    replayRef.current = () => {
      revealed = false; fanned = false;
      setState({ playing: false, revealed: false, fanned: false });
      clearTimeout(timer); timer = setTimeout(reveal, 12000);
      v.currentTime = 0; v.muted = true;
      const p = v.play(); if (p && p.catch) p.catch(() => setShowPill(true));
    };
    timer = setTimeout(() => { if (!revealed) { reveal(); setState((s) => ({ ...s, playing: true })); } }, 12000);

    return () => {
      clearTimeout(timer);
      v.removeEventListener('playing', onPlaying);
      v.removeEventListener('timeupdate', onTime);
      v.removeEventListener('ended', onEnded);
      v.removeEventListener('error', onError);
      v.removeEventListener('loadeddata', onLoaded);
      v.pause();
      root.style.removeProperty('--bg');
      root.style.removeProperty('--ghost');
    };
  }, [reduce]);

  const heroClass = 'hero' + (state.playing ? ' is-playing' : '') + (state.revealed ? ' is-revealed' : '') + (state.fanned ? ' is-fanned' : '') + (reduce ? ' no-motion' : '');

  return (
    <>
      <InlineStyles sheets={SHEETS} />
      <div className="cursor-spotlight" id="cursorSpotlight" aria-hidden="true" />

      <header className={heroClass} id="hero">
        <div className="stage" aria-hidden="true">
          <video ref={videoRef} id="vid" src={HERO_VIDEO} muted autoPlay playsInline preload="auto" crossOrigin="anonymous" />
          <div className="ghost" aria-hidden="true">PEACOCK</div>
          <div className="overlay" />
        </div>
        <button className={'playpill' + (showPill ? ' show' : '')} id="playpill" type="button"
          onClick={() => { const v = videoRef.current; v.muted = true; v.play(); }}>
          &#9654; Play intro
        </button>

        <div className="ui">
          <nav className="nav" aria-label="Primary">
            <PeacockBrand className="brand rv" style={d(0)} />
            <div className="nav-links rv" style={d(1)}>
              <a href="#uploadSection" className="nav-link">Upload</a>
              <a href="#mapCard" className="nav-link">Configure</a>
              <a href="#summaryCard" className="nav-link">Summary</a>
              <a href="#dashPreviewCard" className="nav-link">Previews</a>
              <Link to="/pricing" className="nav-link nav-plans">Plans</Link>
            </div>
            <div className="nav-right rv" style={d(2)}>
              <UiSwitch />
              <div className="nav-status"><span className="status-dot" /><span>Ready</span></div>
            </div>
          </nav>

          <div className="main">
            <div className="copy">
              <div className="hero-badge rv" style={d(3)}>NDMC 311 &middot; Pendency Reporting</div>
              <h1 className="rv" style={d(4)}>Complaint Pendency <em>Report Generator</em></h1>
              <p className="lede rv" style={d(5)}>Turn the raw 311 complaint export into the management dashboard, officer-wise aging report and pivot Excel &mdash; in one go.</p>
              <div className="chips rv" style={d(6)}>
                <span className="chip">5-stage aging</span><span className="chip">Dashboard PDF</span><span className="chip">Officer-wise pivot Excel</span>
              </div>
            </div>
          </div>

          <div className="strip rv" style={d(7)}>
            <button className="replay" id="replay" type="button" onClick={() => replayRef.current()}>&#8635; Replay</button>
          </div>
        </div>
      </header>

      <main className="wrap">
        <Workflow peacock />
      </main>

      <Footer />
    </>
  );
}
