import React from 'react';
import { Link } from '../router.jsx';
import Icon from '../components/Icon.jsx';
import site from '../data/site.js';

/** Closing call-to-action shown at the bottom of every page. */
export default function Cta() {
  return (
    <section className="section" aria-labelledby="ctaTitle">
      <div className="container"><div className="panel cta-band">
        <h2 id="ctaTitle" className="reveal">{site.contactHeading}</h2>
        <p className="reveal">{site.contactText}</p>
        <div className="hero-cta reveal">
          <Link className="btn btn-gold" to="/contact">Send an Enquiry <Icon name="fa-solid fa-paper-plane" /></Link>
          <Link className="btn btn-ghost" to="/careers">Explore Careers</Link>
        </div>
      </div></div>
    </section>
  );
}
