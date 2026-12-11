import React from 'react';
import { Link } from '../router.jsx';
import Photo from '../components/Photo.jsx';
import Icon from '../components/Icon.jsx';

const chips = [
  ['fa-solid fa-globe', 'Web Apps'], ['fa-solid fa-mobile-screen', 'Mobile Apps'], ['fa-solid fa-cloud', 'Cloud'],
  ['fa-solid fa-gear', 'AI / ML'], ['fa-solid fa-chart-pie', 'Data Analytics'],
];

export default function HomeShowcase() {
  return (
    <>
      <section className="section" aria-labelledby="showcaseTitle">
        <div className="container"><div className="panel panel-wide">
          <div className="photo-split">
            <figure className="photo-frame reveal">
              <Photo name="team-meeting" alt="AGS team discussing web apps, mobile apps, cloud, AI/ML and data analytics solutions in a meeting room" />
            </figure>
            <div className="photo-copy reveal">
              <p className="eyebrow">What We Do</p>
              <h2 id="showcaseTitle">Where Technology Meets Talent</h2>
              <p className="lead">Our teams plan, build and support digital solutions with clients, while our HR specialists help organisations find the people to run them.</p>
              <ul className="chip-links">
                {chips.map(([icon, label]) => (
                  <li key={label}><Link to="/services#ats"><Icon name={icon} /> {label}</Link></li>
                ))}
              </ul>
              <p><Link className="btn btn-gold" to="/services">View All Services <Icon name="fa-solid fa-arrow-right" /></Link></p>
            </div>
          </div>
        </div></div>
      </section>

      <section className="section" aria-labelledby="cultureTitle">
        <div className="container">
          <div className="photo-banner reveal">
            <Photo name="team-celebration" alt="The AGS team celebrating together in the office with a cake" />
            <div className="photo-banner-text">
              <p className="eyebrow">Our People</p>
              <h2 id="cultureTitle">A Team That Grows and Celebrates Together</h2>
              <p>Great work comes from people who enjoy working together. Come and be part of it.</p>
              <Link className="btn btn-gold" to="/careers">Join Our Team <Icon name="fa-solid fa-arrow-right" /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
