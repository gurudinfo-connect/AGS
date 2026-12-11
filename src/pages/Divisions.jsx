import React from 'react';
import { Link } from '../router.jsx';
import Icon from '../components/Icon.jsx';
import Divisions from '../sections/Divisions.jsx';
import Cta from '../sections/Cta.jsx';
import site from '../data/site.js';

export default function DivisionsPage() {
  return (
    <>
      <div className="page-top"></div>
      <Divisions />
      <section className="section" aria-labelledby="compareTitle">
        <div className="container"><div className="panel panel-wide">
          <header className="section-head center reveal">
            <p className="eyebrow">Which division?</p>
            <h2 id="compareTitle">Choose the Right Starting Point</h2>
            <p className="lead">Not sure where your need fits? Use this quick guide, or send one enquiry and we will route it for you.</p>
          </header>
          <div className="compare">
            <article className="card reveal"><span className="icon-badge"><Icon name="fa-solid fa-microchip" /></span>
              <h3>Choose ATS when you need technology</h3>
              <ul><li>New software, web or mobile applications</li><li>Testing, support and maintenance of existing systems</li><li>Cloud, DevOps, security, AI and analytics</li><li>IT consulting, staffing and outsourcing</li></ul>
              <div className="actions"><Link className="btn btn-blue" to="/services#ats">ATS services</Link><a className="btn btn-ghost" href={site.ats.url} target="_blank" rel="noopener noreferrer">Visit ATS website</a></div></article>
            <article className="card reveal"><span className="icon-badge gold"><Icon name="fa-solid fa-user-tie" /></span>
              <h3>Choose AHS when you need people</h3>
              <ul><li>IT and non-IT recruitment</li><li>Talent acquisition and candidate sourcing</li><li>Workforce management and HR consulting</li><li>Industry-specific and professional hiring</li></ul>
              <div className="actions"><Link className="btn btn-gold" to="/services#ahs">AHS services</Link><a className="btn btn-ghost" href={site.ahs.url} target="_blank" rel="noopener noreferrer">Visit AHS website</a></div></article>
          </div>
        </div></div>
      </section>
      <Cta />
    </>
  );
}
