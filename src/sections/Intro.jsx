import React from 'react';
import { Link } from '../router.jsx';

export default function Intro() {
  return (
    <section id="intro" className="section intro" aria-labelledby="heroTitle">
      <div className="container">
        <div className="hero-panel">
          <div className="hero-copy">
            <p className="eyebrow hero-anim">Global Technology &amp; Human Resource Solutions</p>
            <h1 className="hero-title" id="heroTitle">
              <span className="line"><span className="line-inner sweep">Connecting Technology.</span></span>
              <span className="line"><span className="line-inner sweep sweep-delay-1">Empowering People.</span></span>
              <span className="line"><span className="line-inner sweep sweep-gold sweep-delay-2">Building Tomorrow.</span></span>
            </h1>
          </div>
          <div className="hero-side">
            <p className="hero-lead hero-anim">AGS – AIyyaaR Global Solutions brings together innovative IT services and strategic human resource solutions to help businesses transform, grow and succeed in an increasingly connected world.</p>
            <div className="hero-cta hero-anim">
              <Link className="btn btn-gold" to="/services">Explore Our Solutions</Link>
              <Link className="btn btn-ghost" to="/contact">Partner With AGS</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
