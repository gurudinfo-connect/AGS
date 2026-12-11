import React, { useEffect, useRef, useState } from 'react';

/** Counts up to `end` once when scrolled into view. Renders the final number without JS animation support. */
export default function Counter({ end }) {
  const ref = useRef(null);
  const [value, setValue] = useState(end);

  useEffect(() => {
    const el = ref.current;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!el || reduce || !('IntersectionObserver' in window)) return;
    setValue(0);
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const dur = 1600;
      const tick = (now) => {
        const t = Math.min(1, (now - start) / dur);
        setValue(Math.round(end * (1 - Math.pow(1 - t, 2))));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.3 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [end]);

  return <strong ref={ref}>{value}</strong>;
}
