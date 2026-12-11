import React from 'react';
import { Link } from '../router.jsx';
import Icon from '../components/Icon.jsx';
import industries from '../data/industries.js';

export default function IndustriesStrip() {
  return (
    <section className="section" aria-labelledby="indStripTitle">
      <div className="container"><div className="panel">
        <header className="section-head center reveal">
          <p className="eyebrow">Industries</p>
          <h2 id="indStripTitle">Empowering Businesses Across Industries</h2>
        </header>
        <ul className="chip-links reveal" style={{ justifyContent: 'center' }}>
          {industries.map((ind) => (
            <li key={ind.name}><Link to="/industries"><Icon name={ind.icon} /> {ind.name}</Link></li>
          ))}
        </ul>
        <p style={{ textAlign: 'center', margin: '2rem 0 0' }} className="reveal"><Link className="btn btn-ghost" to="/industries">Explore Industries</Link></p>
      </div></div>
    </section>
  );
}
