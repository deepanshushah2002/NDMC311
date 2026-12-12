import { useLayoutEffect } from 'react';

/**
 * Injects one or more stylesheet strings into <head> while mounted and removes them on unmount.
 * This keeps the Classic/Fun and Peacock stylesheets from ever being active at the same time.
 */
export default function InlineStyles({ sheets }) {
  useLayoutEffect(() => {
    const nodes = sheets.map((css) => {
      const el = document.createElement('style');
      el.setAttribute('data-ui-sheet', '');
      el.textContent = css;
      document.head.appendChild(el);
      return el;
    });
    return () => nodes.forEach((n) => n.remove());
  }, [sheets]);
  return null;
}
