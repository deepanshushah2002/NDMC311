import { useEffect, useRef } from 'react';

export const HERO_VIDEO = 'https://thinkingods.com/demos/peacock-hero/hero.mp4';

/** Fixed, muted looping-start video behind the Pricing and Payment pages (the tool page has its own hero). */
export default function PeacockBackdrop() {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    const p = v.play();
    if (p && p.catch) p.catch(() => {});
  }, []);
  return (
    <div className="stage" aria-hidden="true">
      <video ref={ref} id="vid" src={HERO_VIDEO} muted autoPlay playsInline preload="auto" crossOrigin="anonymous" />
      <div className="overlay" />
    </div>
  );
}
