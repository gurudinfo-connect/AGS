import React from 'react';
import Icon from '../components/Icon.jsx';

const reasons = [
  ['fa-solid fa-layer-group', 'Dual Expertise', 'Technology and HR solutions under one corporate identity.'],
  ['fa-solid fa-bullseye', 'Business-Focused Approach', 'Solutions aligned with business objectives.'],
  ['fa-solid fa-user-graduate', 'Skilled Professionals', 'Access to technology expertise and talent networks.'],
  ['fa-solid fa-sliders', 'Flexible Engagement', 'Solutions designed for different business requirements.'],
  ['fa-solid fa-rocket', 'Innovation-Driven', 'Embracing modern tools and evolving industry practices.'],
  ['fa-solid fa-handshake', 'Long-Term Partnership', 'Building lasting professional relationships.'],
];

export default function Why() {
  return (
    <section id="why" className="section" aria-labelledby="whyTitle">
      <div className="container"><div className="panel">
        <header className="section-head center reveal">
          <p className="eyebrow">Why AGS</p>
          <h2 id="whyTitle">Why Businesses Choose AGS</h2>
        </header>
        <div className="grid grid-3 why-grid">
          {reasons.map(([icon, title, text], i) => (
            <article key={title} className="card why-card reveal">
              <span className="why-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <span className={'icon-badge ' + (i % 2 ? 'gold' : '')}><Icon name={icon} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div></div>
    </section>
  );
}
