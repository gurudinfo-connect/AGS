import { useEffect } from 'react';

const reduced = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Adds `.in` to every `.reveal` element as it scrolls into view. Re-runs on each page change. */
export function useReveal(routeKey) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal:not(.in)'));
    if (reduced() || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    let batch = 0;
    const io = new IntersectionObserver(
      (entries) => {
        entries.filter((e) => e.isIntersecting).forEach((e, i) => {
          e.target.style.transitionDelay = i * 90 + 'ms';
          e.target.classList.add('in');
          io.unobserve(e.target);
        });
        batch++;
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.05 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [routeKey]);
}

/** Glass header on scroll and the veil that fades in over the fixed artwork. */
export function useScrollState(routeKey) {
  useEffect(() => {
    const root = document.documentElement;
    let ticking = false;
    const update = () => {
      const y = window.scrollY || 0;
      const header = document.getElementById('siteHeader');
      if (header) header.classList.toggle('scrolled', y > 24);
      const hero = document.getElementById('home');
      if (hero) {
        const span = (hero.offsetHeight || window.innerHeight) * 0.85;
        const p = Math.min(1, Math.max(0, y / span));
        root.style.setProperty('--veil', (0.04 + 0.96 * p).toFixed(3));
      } else {
        root.style.setProperty('--veil', '0.85');
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => { update(); ticking = false; });
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
    };
  }, [routeKey]);
}

/** Desktop-only pointer effects: 3D tilt on `.tilt` cards and a soft cursor light. */
export function usePointerEffects(routeKey) {
  useEffect(() => {
    if (reduced()) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const cleanups = [];

    document.querySelectorAll('.tilt').forEach((el) => {
      let raf = 0;
      const move = (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          el.style.setProperty('--ry', ((px - 0.5) * 9).toFixed(2) + 'deg');
          el.style.setProperty('--rx', ((0.5 - py) * 7).toFixed(2) + 'deg');
          el.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
          el.style.setProperty('--my', (py * 100).toFixed(1) + '%');
        });
      };
      const leave = () => {
        cancelAnimationFrame(raf);
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
      };
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      cleanups.push(() => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); });
    });

    const glow = document.querySelector('.cursor-glow');
    if (glow) {
      let tx = window.innerWidth / 2, ty = window.innerHeight / 2, x = tx, y = ty, running = false, raf = 0;
      const loop = () => {
        x += (tx - x) * 0.12; y += (ty - y) * 0.12;
        glow.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
        if (Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5) raf = requestAnimationFrame(loop);
        else running = false;
      };
      const move = (e) => {
        tx = e.clientX; ty = e.clientY;
        glow.classList.add('on');
        if (!running) { running = true; raf = requestAnimationFrame(loop); }
      };
      const off = () => glow.classList.remove('on');
      window.addEventListener('pointermove', move, { passive: true });
      document.addEventListener('pointerleave', off);
      cleanups.push(() => {
        cancelAnimationFrame(raf);
        window.removeEventListener('pointermove', move);
        document.removeEventListener('pointerleave', off);
      });
    }
    return () => cleanups.forEach((fn) => fn());
  }, [routeKey]);
}
