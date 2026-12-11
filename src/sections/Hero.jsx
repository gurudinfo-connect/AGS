import React from 'react';
import HeroParticles from '../components/HeroParticles.jsx';

/** Hero – only the fixed brand artwork plus subtle effects. The headline block lives in Intro. */
export default function Hero() {
  return (
    <section id="home" className="hero" aria-label="AGS – AIyyaaR Global Solutions">
      <HeroParticles />
      <div className="orb orb-blue" aria-hidden="true"></div>
      <div className="orb orb-gold" aria-hidden="true"></div>
    </section>
  );
}
