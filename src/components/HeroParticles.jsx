import React, { useEffect, useRef } from 'react';

/** Blue digital particles with faint network lines over the hero artwork. */
export default function HeroParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = document.getElementById('home');
    if (!canvas || !hero || !canvas.getContext) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, pts = [], running = false, raf = 0, rt = 0;
    const small = () => window.innerWidth < 768;
    const make = () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.3 + 0.5, gold: Math.random() < 0.18,
    });
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(64, (w * h) / (small() ? 22000 : 26000)));
      pts = Array.from({ length: n }, make);
    };
    const frame = () => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      const link = small() ? 85 : 115;
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10; else if (p.y > h + 10) p.y = -10;
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = Math.sqrt(dx * dx + dy * dy);
          if (d < link) {
            ctx.strokeStyle = 'rgba(0,166,255,' + ((1 - d / link) * 0.2).toFixed(3) + ')';
            ctx.lineWidth = 0.7;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        ctx.fillStyle = p.gold ? 'rgba(255,215,122,.7)' : 'rgba(0,166,255,.75)';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (!running) { running = true; raf = requestAnimationFrame(frame); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    const onResize = () => { clearTimeout(rt); rt = setTimeout(resize, 200); };
    const onVis = () => (document.hidden ? stop() : start());

    resize();
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVis);
    const io = new IntersectionObserver((en) => (en[0].isIntersecting ? start() : stop()), { threshold: 0 });
    io.observe(hero);
    return () => {
      stop(); io.disconnect(); clearTimeout(rt);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas ref={canvasRef} id="heroParticles" className="hero-canvas" aria-hidden="true"></canvas>;
}
