import React from 'react';
import { Link } from '../router.jsx';
import Icon from '../components/Icon.jsx';
import Breadcrumb from './Breadcrumb.jsx';
import ServicesPhoto from '../sections/ServicesPhoto.jsx';
import Cta from '../sections/Cta.jsx';
import site from '../data/site.js';
import services from '../data/services.js';
import { asset } from '../utils.js';
import { helpPreviewEnabled, helpRoot } from '../data/sendmeHelp.js';
import { baridHelpRoot } from '../data/baridHelp.js';

export default function ServicesPage() {
  const ats = services.filter((s) => s.division === 'ATS');
  const ahs = services.filter((s) => s.division === 'AHS');
  return (
    <>
      <div className="page-top"></div>
      <section className="section" aria-labelledby="servicesPageTitle">
        <div className="container"><div className="panel panel-wide">
          <Breadcrumb trail={[['Services']]} />
          <header className="section-head page-head">
            <p className="eyebrow">Our Services</p>
            <h1 id="servicesPageTitle">Solutions Designed for Modern Businesses</h1>
            <p className="lead">We offer a wide range of services to our clients as per requirement. Open any service to read how we work, then tell us what you need.</p>
          </header>
          <ul className="chip-links">
            <li><Link to="/services#ats"><Icon name="fa-solid fa-microchip" /> Technology Solutions &middot; ATS</Link></li>
            <li><Link to="/services#ahs"><Icon name="fa-solid fa-user-tie" /> HR Solutions &middot; AHS</Link></li>
            <li><Link to="/services#barid"><Icon name="fa-solid fa-book-open" /> Barid-IN User Documents</Link></li>
            <li><Link to="/services#sendme"><Icon name="fa-solid fa-book-open" /> Send ME/U User Documents</Link></li>
          </ul>
        </div></div>
      </section>

      <section className="section" id="barid" aria-labelledby="baridTitle">
        <div className="container"><div className="panel panel-wide group-block">
          <div style={{display:'flex',alignItems:'center',gap:'1rem',flexWrap:'wrap'}}>
            <img src={asset('logos/barid-logo.webp')} alt="Barid-IN logo" width="190" height="76" style={{objectFit:'contain',flexShrink:0}} />
            <div><p className="eyebrow" style={{marginBottom:'.35rem'}}>Product support</p><h2 id="baridTitle" style={{marginBottom:0}}>Barid-IN – User Documents & FAQs</h2></div>
          </div>
          <p className="lead" style={{marginTop:'1rem'}}>All your tickets, in one place. Explore the 43 user and administrator guides covering ticket management, employee services, collaboration, scheduling, email and configuration.</p>
          <div style={{display:'flex',gap:'.75rem',flexWrap:'wrap'}}>
            <Link className="btn btn-blue btn-sm" to={baridHelpRoot}>Open Barid-IN Help Center <Icon name="fa-solid fa-arrow-right" /></Link>
            <Link className="btn btn-gold btn-sm" to={baridHelpRoot+'/documents'}>User Documents</Link>
            <Link className="btn btn-gold btn-sm" to={baridHelpRoot+'/faq'}>FAQs</Link>
          </div>
        </div></div>
      </section>
      <section className="section" id="sendme" aria-labelledby="sendmeTitle">
        <div className="container"><div className="panel panel-wide group-block">
          <div style={{display:'flex',alignItems:'center',gap:'1rem',flexWrap:'wrap'}}>
            <img src={asset('logos/sendme-logo.webp')} alt="Send ME/U logo" width="76" height="76" style={{objectFit:'contain',flexShrink:0}} />
            <div><p className="eyebrow" style={{marginBottom:'.35rem'}}>Product support{helpPreviewEnabled ? ' · Review preview' : ''}</p><h2 id="sendmeTitle" style={{marginBottom:0}}>Send ME/U – User Documents & FAQs</h2></div>
          </div>
          <p className="lead" style={{marginTop:'1rem'}}>{helpPreviewEnabled ? 'Browse the Help Center, read all 23 supplied policy drafts and find answers to frequently asked questions. Documents are pending legal and technical review.' : 'Explore Send ME/U user guidance, 23 documentation topics and frequently asked questions. Final policy documents will be available after approval.'}</p>
          <div style={{display:'flex',gap:'.75rem',flexWrap:'wrap'}}>
            <Link className="btn btn-blue btn-sm" to={helpRoot}>Open Send ME/U Help Center <Icon name="fa-solid fa-arrow-right" /></Link>
            <Link className="btn btn-gold btn-sm" to={helpRoot+'/documents'}>User Documents</Link>
            <Link className="btn btn-gold btn-sm" to={helpRoot+'/faq'}>FAQs</Link>
          </div>
        </div></div>
      </section>

      <section className="section" id="ats" aria-labelledby="atsTitle">
        <div className="container"><div className="panel panel-wide group-block">
          <div className="group-head">
            <h2 id="atsTitle" style={{ color: 'var(--neon)' }}><Icon name="fa-solid fa-microchip" /> Technology Solutions &ndash; ATS</h2>
            <a className="btn btn-blue btn-sm" href={site.ats.url} target="_blank" rel="noopener noreferrer">ATS website <Icon name="fa-solid fa-arrow-up-right-from-square" /></a>
          </div>
          <div className="svc-grid">
            {ats.map((s) => (
              <Link key={s.slug} className="card svc-card reveal" id={s.slug} to={'/service/' + s.slug}>
                {s.image && (
                  <span className="svc-img"><img src={asset(s.image)} alt="" width="640" height="420" loading="lazy" decoding="async" /><span className="svc-ico"><Icon name={s.icon} /></span></span>
                )}
                <span className="svc-body"><h3>{s.title}</h3><p>{s.short}</p><span className="learn-more">Learn More <Icon name="fa-solid fa-arrow-right" /></span></span>
              </Link>
            ))}
          </div>
        </div></div>
      </section>

      <section className="section" id="ahs" aria-labelledby="ahsTitle">
        <div className="container"><div className="panel panel-wide group-block">
          <div className="group-head">
            <h2 id="ahsTitle" style={{ color: 'var(--champagne)' }}><Icon name="fa-solid fa-user-tie" /> Human Resource Solutions &ndash; AHS</h2>
            <a className="btn btn-gold btn-sm" href={site.ahs.url} target="_blank" rel="noopener noreferrer">AHS website <Icon name="fa-solid fa-arrow-up-right-from-square" /></a>
          </div>
          <div className="svc-grid gold">
            {ahs.map((s) => (
              <Link key={s.slug} className="card svc-card reveal" id={s.slug} to={'/service/' + s.slug}>
                <span className="icon-badge gold"><Icon name={s.icon} /></span>
                <span className="svc-body" style={{ padding: '.9rem 0 0' }}><h3>{s.title}</h3><p>{s.short}</p><span className="learn-more">Learn More <Icon name="fa-solid fa-arrow-right" /></span></span>
              </Link>
            ))}
          </div>
        </div></div>
      </section>
      <ServicesPhoto />
      <Cta />
    </>
  );
}
