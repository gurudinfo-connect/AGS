import React from 'react';
import { Link } from '../router.jsx';
import Brand from './Brand.jsx';
import Icon from './Icon.jsx';
import site, { socialLinks } from '../data/site.js';
import { asset, telHref } from '../utils.js';
import { NAV } from './Header.jsx';

export default function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="container">
        <div className="panel footer-panel">
          <div className="footer-grid">
            <div className="footer-col footer-brand">
              <Link className="brand" to="/" aria-label="AGS – AIyyaaR Global Solutions, home">
                <img src={asset('logos/ags-logo-600.png')} alt="AGS logo" width="82" height="61" loading="lazy" decoding="async" />
                <span className="brand-text">
                  <strong aria-hidden="true"><b className="g">AI</b><b className="s">yyaa</b><b className="g">R</b></strong>
                  <span>Global Solutions</span>
                </span>
              </Link>
              <p>{site.footerDescription}</p>
            </div>

            <div className="footer-col">
              <h3>Quick Links</h3>
              <ul>
                {NAV.map(([key, label, to]) => (
                  <li key={key}><Link to={to}>{label.replace(' AGS', '').replace('Our ', '')}</Link></li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h3>Our Divisions</h3>
              <ul>
                <li><a href={site.ats.url} target="_blank" rel="noopener noreferrer"><Icon name="fa-solid fa-microchip" /> ATS – <Brand text="AIyyaaR Tech Solutions" /></a></li>
                <li><a href={site.ahs.url} target="_blank" rel="noopener noreferrer"><Icon name="fa-solid fa-user-tie" /> AHS – <Brand text="AIyyaaR HR Solutions" /></a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h3>Contact Information</h3>
              <ul className="contact-list">
                <li>
                  <span className="cl-label">ATS</span>
                  <a href={'mailto:' + site.ats.email}>{site.ats.email}</a>
                  <a href={telHref(site.ats.phone)}>{site.ats.phone}</a>
                </li>
                <li>
                  <span className="cl-label">AHS</span>
                  <a href={'mailto:' + site.ahs.email}>{site.ahs.email}</a>
                  {site.ahs.emailSecondary && <a href={'mailto:' + site.ahs.emailSecondary}>{site.ahs.emailSecondary}</a>}
                  <a href={telHref(site.ahs.phone)}>{site.ahs.phone}</a>
                </li>
              </ul>
              {socialLinks.length > 0 && (
                <ul className="social-list" aria-label="Social media">
                  {socialLinks.map((s) => (
                    <li key={s.platform}><a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.platform}><Icon name={s.icon} /></a></li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} AGS – AIyyaaR Global Solutions. All Rights Reserved.</p>
            <p className="legal-links">
              <Link to="/privacy-policy">Privacy Policy</Link>
              <Link to="/terms">Terms &amp; Conditions</Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
