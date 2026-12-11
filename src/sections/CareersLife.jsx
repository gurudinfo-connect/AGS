import React from 'react';
import Photo from '../components/Photo.jsx';

export default function CareersLife() {
  return (
    <section className="section" aria-labelledby="lifeTitle">
      <div className="container"><div className="panel panel-wide">
        <header className="section-head center reveal">
          <p className="eyebrow">Life at AGS</p>
          <h2 id="lifeTitle">Great People Build Great Products</h2>
          <p className="lead">A friendly, collaborative workplace where ideas are shared openly and every voice counts.</p>
        </header>
        <div className="photo-duo">
          <figure className="photo-card reveal">
            <Photo name="collaboration-lounge" alt="AGS colleagues discussing ideas in the lounge under the message Great People Build Great Products" />
            <figcaption><strong>Collaborate</strong> Share ideas freely, in the lounge as much as in the meeting room.</figcaption>
          </figure>
          <figure className="photo-card reveal">
            <Photo name="lounge-culture" alt="AGS colleagues relaxing over coffee beside the wall reading Good Ideas, Great Team, Amazing Work" />
            <figcaption><strong>Connect</strong> Good ideas, a great team and plenty of coffee breaks.</figcaption>
          </figure>
        </div>
      </div></div>
    </section>
  );
}
