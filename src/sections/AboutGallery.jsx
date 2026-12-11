import React from 'react';
import { Link } from '../router.jsx';
import Photo from '../components/Photo.jsx';
import Icon from '../components/Icon.jsx';

export default function AboutGallery() {
  return (
    <>
      <section className="section" aria-labelledby="visionTitle">
        <div className="container"><div className="panel panel-wide">
          <div className="photo-split">
            <figure className="photo-frame reveal">
              <Photo name="vision-presentation" alt="An AGS team member presenting the company vision to colleagues" />
            </figure>
            <div className="photo-copy reveal">
              <p className="eyebrow">Our Vision</p>
              <h2 id="visionTitle">Smarter Solutions. Stronger Businesses. A Better Tomorrow.</h2>
              <p className="lead">We want every organisation we work with to be able to use technology and talent with confidence.</p>
              <ul className="tick-list">
                <li><Icon name="fa-solid fa-circle-check" /> Smarter solutions that fit real business needs</li>
                <li><Icon name="fa-solid fa-circle-check" /> Stronger businesses built on the right technology and people</li>
                <li><Icon name="fa-solid fa-circle-check" /> A better tomorrow through continuous improvement</li>
              </ul>
            </div>
          </div>
        </div></div>
      </section>

      <section className="section" aria-labelledby="workplaceTitle">
        <div className="container"><div className="panel panel-wide">
          <div className="photo-split reverse">
            <figure className="photo-frame reveal">
              <Photo name="reception" alt="AGS – AIyyaaR Global Solutions reception with the message Innovate, Build, Grow Together" h={788} />
            </figure>
            <div className="photo-copy reveal">
              <p className="eyebrow">Our Workplace</p>
              <h2 id="workplaceTitle">Innovate. Build. Grow Together.</h2>
              <p className="lead">Our offices are designed for open conversation and teamwork, because the best ideas usually come from people talking to each other.</p>
              <p><Link className="btn btn-ghost" to="/contact">Visit or Contact Us <Icon name="fa-solid fa-arrow-right" /></Link></p>
            </div>
          </div>
        </div></div>
      </section>
    </>
  );
}
