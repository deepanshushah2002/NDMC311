import { useEffect } from 'react';

const FACES = ['🏃🏻‍♂️', '🐕', '🐈', '🦆', '🛸', '🐒', '🐢', '🐑', '🐅', '🦌', '🦖', '🐳', '🐼'];

/**
 * Pointer effects + cartoon decorations used on the Classic/Fun pricing page
 * (cursor spotlight, card tilt, random runners, card critters). Ported from the original pricing.html.
 */
export default function usePageEffects() {
  useEffect(() => {
    const cleanups = [];
    const reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const coarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);

    document.querySelectorAll('.bg-cartoon-runner').forEach((character) => {
      const pick = () => {
        const choices = FACES.filter((f) => f !== character.textContent.trim());
        character.textContent = choices[Math.floor(Math.random() * choices.length)];
      };
      pick();
      character.addEventListener('animationiteration', pick);
      cleanups.push(() => character.removeEventListener('animationiteration', pick));
    });

    const added = [];
    document.querySelectorAll('.card').forEach((card) => {
      if (card.querySelector('.card-cartoon-critter')) return;
      [['hanging-monkey', '🐒'], ['perched-bird bird-one', '🐦'], ['perched-bird bird-two', '🐤']].forEach(([cls, face]) => {
        const critter = document.createElement('span');
        critter.className = 'card-cartoon-critter ' + cls;
        critter.setAttribute('aria-hidden', 'true');
        critter.textContent = face;
        card.appendChild(critter);
        added.push(critter);
      });
    });
    cleanups.push(() => added.forEach((n) => n.remove()));

    if (!reduced && !coarse) {
      const spot = document.getElementById('cursorSpotlight');
      let tx = window.innerWidth / 2, ty = window.innerHeight / 2, sx = tx, sy = ty, raf = 0;
      const paint = () => { if (spot) spot.style.transform = 'translate(' + sx + 'px,' + sy + 'px) translate(-50%,-50%)'; };
      const loop = () => {
        sx += (tx - sx) * 0.12; sy += (ty - sy) * 0.12; paint();
        raf = (Math.abs(tx - sx) > 0.5 || Math.abs(ty - sy) > 0.5) ? requestAnimationFrame(loop) : 0;
      };
      paint();
      const onMove = (e) => { tx = e.clientX; ty = e.clientY; if (!raf) raf = requestAnimationFrame(loop); };
      window.addEventListener('mousemove', onMove, { passive: true });
      cleanups.push(() => { window.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf); });

      document.querySelectorAll('.tilt-card').forEach((card) => {
        let r = 0, ev = null;
        const apply = () => {
          r = 0; if (!ev) return;
          const b = card.getBoundingClientRect();
          const x = ev.clientX - b.left, y = ev.clientY - b.top;
          card.style.setProperty('--mouse-x', x + 'px');
          card.style.setProperty('--mouse-y', y + 'px');
          const rx = ((y - b.height / 2) / (b.height / 2)) * -3.5;
          const ry = ((x - b.width / 2) / (b.width / 2)) * 3.5;
          card.style.transform = 'perspective(1000px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) translateY(-2px)';
        };
        const move = (e) => { ev = e; card.classList.add('tilting'); if (!r) r = requestAnimationFrame(apply); };
        const leave = () => {
          ev = null; card.classList.remove('tilting');
          card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        };
        card.addEventListener('mousemove', move, { passive: true });
        card.addEventListener('mouseleave', leave);
        cleanups.push(() => { card.removeEventListener('mousemove', move); card.removeEventListener('mouseleave', leave); });
      });
    }
    return () => cleanups.forEach((fn) => fn());
  }, []);
}
