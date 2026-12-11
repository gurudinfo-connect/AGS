import React from 'react';
import Icon from '../components/Icon.jsx';
import { StatStrip } from './StatStrip.jsx';
import site from '../data/site.js';

const icons = ['fa-solid fa-lightbulb', 'fa-solid fa-people-group', 'fa-solid fa-seedling'];

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="aboutTitle">
      <div className="container"><div className="panel">
        <header className="section-head reveal">
          <p className="eyebrow">About AGS</p>
          <h2 id="aboutTitle">{site.aboutHeading}</h2>
          <p className="lead">{site.aboutText}</p>
        </header>
        <div className="grid grid-3 about-cards">
          {site.aboutCards.map((c, i) => (
            <article key={c.title} className="card info-card reveal">
              <span className={'icon-badge ' + (i === 1 ? 'gold' : '')}><Icon name={icons[i]} /></span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </div>
        <StatStrip />
      </div></div>
    </section>
  );
}
