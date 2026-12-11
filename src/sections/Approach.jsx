import React, { useEffect, useRef, useState } from 'react';
import Icon from '../components/Icon.jsx';

const steps = [
  ['01', 'Understand', "Understand the client's requirements and business challenges.", 'fa-solid fa-ear-listen'],
  ['02', 'Strategize', 'Develop an appropriate technology or workforce strategy.', 'fa-solid fa-chess'],
  ['03', 'Deliver', 'Implement the proposed solution with a focus on quality and efficiency.', 'fa-solid fa-paper-plane'],
  ['04', 'Support', 'Provide ongoing assistance and maintain strong client relationships.', 'fa-solid fa-life-ring'],
  ['05', 'Grow', 'Continuously identify opportunities for improvement and business growth.', 'fa-solid fa-arrow-trend-up'],
];

export default function Approach() {
  const ref = useRef(null);
  const [p, setP] = useState(0);

  // Progress line + step activation follow the scroll.
  useEffect(() => {
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.72, end = vh * 0.62;
      const total = r.height + (start - end);
      setP(Math.min(1, Math.max(0, (start - r.top) / total)));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  return (
    <section id="approach" className="section" aria-labelledby="approachTitle">
      <div className="container"><div className="panel panel-wide">
        <header className="section-head center reveal">
          <p className="eyebrow">Our Approach</p>
          <h2 id="approachTitle">How We Work With You</h2>
          <p className="lead">A clear, collaborative process from first conversation to long-term growth.</p>
        </header>
        <ol className="timeline reveal" id="timeline" ref={ref} style={{ '--p': p.toFixed(3) }}>
          <li className="timeline-line" aria-hidden="true"><span className="timeline-progress"></span></li>
          {steps.map(([no, title, text, icon], i) => (
            <li key={no} className={'step' + (p >= (i / steps.length) * 0.92 + (i ? 0.02 : 0) || i === 0 ? ' active' : '')}>
              <span className="step-dot" aria-hidden="true"><Icon name={icon} /></span>
              <span className="step-no">{no}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div></div>
    </section>
  );
}
