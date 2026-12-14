import React from 'react';
import { Link, useRoute } from '../router.jsx';
import Icon from '../components/Icon.jsx';
import Breadcrumb from './Breadcrumb.jsx';
import Cta from '../sections/Cta.jsx';
import site from '../data/site.js';
import services from '../data/services.js';
import { asset, paragraphs, safeDecode } from '../utils.js';

export default function ServiceDetail() {
  const { path } = useRoute();
  const slug = safeDecode(path.split('/')[2] || '');
  const svc = services.find((s) => s.slug === slug);

  if (!svc) {
    return (
      <>
        <div className="page-top"></div>
        <section className="section"><div className="container"><div className="panel center" style={{ textAlign: 'center' }}>
          <h1>Service not found</h1>
          <p>The service you are looking for is not available.</p>
          <p><Link className="btn btn-gold" to="/services">View all services</Link></p>
        </div></div></section>
      </>
    );
  }

  const isAts = svc.division === 'ATS';
  const division = isAts ? site.ats : site.ahs;
  const divName = isAts ? 'AIyyaaR Tech Solutions' : 'AIyyaaR HR Solutions';
  const hasBody = svc.detailsTop.trim() !== '';
  const related = services.filter((s) => s.division === svc.division && s.slug !== svc.slug);
  const enquiry = `/contact?interest=${svc.division}&service=${encodeURIComponent(svc.title)}#contact`;

  return (
    <>
      <div className="page-top"></div>
      <section className="section" aria-labelledby="svcTitle">
        <div className="container"><div className="panel panel-wide">
          <Breadcrumb trail={[['Services', '/services'], [svc.title]]} />
          <header className="section-head page-head" style={{ marginBottom: 0 }}>
            <p className="eyebrow">{isAts ? 'Technology Solutions · ATS' : 'HR Solutions · AHS'}</p>
            <h1 id="svcTitle">{svc.title}</h1>
            <p className="lead">{svc.short}</p>
          </header>

          {hasBody ? (
            <>
              <div className="svc-detail">
                {svc.image && <figure><img src={asset(svc.image)} alt={`${svc.title} – ${divName}`} width="640" height="420" decoding="async" /></figure>}
                <div className="prose">{paragraphs(svc.detailsTop).map((p, i) => <p key={i}>{p}</p>)}</div>
              </div>
              {svc.detailsBottom.trim() !== '' && (
                <div className="prose closing">{paragraphs(svc.detailsBottom).map((p, i) => <p key={i}>{p}</p>)}</div>
              )}
            </>
          ) : (
            <div className="prose closing" style={{ marginTop: '2rem' }}>
              <p>Tell us about your requirement and the {divName} team will get back to you with how we can help. You can also read more on the official {isAts ? 'ATS' : 'AHS'} website.</p>
            </div>
          )}

          <div className="svc-actions">
            <Link className={'btn ' + (isAts ? 'btn-blue' : 'btn-gold')} to={enquiry}>Enquire About This Service <Icon name="fa-solid fa-paper-plane" /></Link>
            <a className="btn btn-ghost" href={division.url} target="_blank" rel="noopener noreferrer">Visit {isAts ? 'ATS' : 'AHS'} website <Icon name="fa-solid fa-arrow-up-right-from-square" /></a>
            <Link className="btn btn-ghost" to={'/services#' + svc.division.toLowerCase()}>&larr; All services</Link>
          </div>

          {related.length > 0 && (
            <>
              <h2 className="related-title">More {isAts ? 'technology' : 'HR'} services</h2>
              <ul className={'chip-links' + (isAts ? '' : ' gold')}>
                {related.map((r) => <li key={r.slug}><Link to={'/service/' + r.slug}><Icon name={r.icon} /> {r.title}</Link></li>)}
              </ul>
            </>
          )}
        </div></div>
      </section>
      <Cta />
    </>
  );
}
