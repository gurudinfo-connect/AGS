import React from 'react';
import { Link } from '../router.jsx';
import Photo from '../components/Photo.jsx';
import Icon from '../components/Icon.jsx';

export default function ServicesPhoto() {
  return (
    <section className="section" aria-labelledby="svcCollabTitle">
      <div className="container"><div className="panel panel-wide">
        <div className="photo-split reverse">
          <figure className="photo-frame reveal">
            <Photo name="team-laptop" alt="AGS colleagues working together around a laptop" />
          </figure>
          <div className="photo-copy reveal">
            <p className="eyebrow">How We Deliver</p>
            <h2 id="svcCollabTitle">Built Together, Step by Step</h2>
            <p className="lead">Every engagement starts with listening. Our people work alongside yours to understand the problem, agree a plan and deliver it with care.</p>
            <p><Link className="btn btn-gold" to="/contact">Discuss Your Requirement <Icon name="fa-solid fa-arrow-right" /></Link></p>
          </div>
        </div>
      </div></div>
    </section>
  );
}
