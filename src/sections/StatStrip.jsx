import React from 'react';
import Counter from '../components/Counter.jsx';
import services from '../data/services.js';
import industries from '../data/industries.js';

/** Every number is counted from the site's own data; nothing is invented. */
export function StatStrip() {
  return (
    <ul className="stat-strip reveal" aria-label="AGS at a glance">
      <li><Counter end={3} /><span>Business Divisions</span></li>
      <li><Counter end={services.length} /><span>Service Areas</span></li>
      <li><Counter end={industries.length} /><span>Industry Sectors</span></li>
    </ul>
  );
}

export default function Glance() {
  return (
    <section className="section glance" aria-label="AGS at a glance">
      <div className="container"><div className="panel"><StatStrip /></div></div>
    </section>
  );
}
