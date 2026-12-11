import React from 'react';
import Breadcrumb from './Breadcrumb.jsx';
import About from '../sections/About.jsx';
import AboutGallery from '../sections/AboutGallery.jsx';
import Approach from '../sections/Approach.jsx';
import Why from '../sections/Why.jsx';
import Cta from '../sections/Cta.jsx';
import site from '../data/site.js';

export default function AboutPage() {
  return (
    <>
      <div className="page-top"></div>
      <section className="section" aria-labelledby="aboutPageTitle">
        <div className="container"><div className="panel">
          <Breadcrumb trail={[['About AGS']]} />
          <header className="section-head page-head">
            <p className="eyebrow">About AGS</p>
            <h1 id="aboutPageTitle">{site.aboutHeading}</h1>
            <p className="lead">{site.aboutText}</p>
          </header>
        </div></div>
      </section>
      <About /><AboutGallery /><Approach /><Why /><Cta />
    </>
  );
}
