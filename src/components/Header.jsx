import React, { useEffect, useState } from 'react';
import { Link } from '../router.jsx';
import Brand from './Brand.jsx';
import { asset } from '../utils.js';

export const NAV = [
  ['home', 'Home', '/'],
  ['about', 'About AGS', '/about'],
  ['divisions', 'Our Divisions', '/divisions'],
  ['services', 'Services', '/services'],
  ['industries', 'Industries', '/industries'],
  ['careers', 'Careers', '/careers'],
  ['contact', 'Contact', '/contact'],
];

export default function Header({ active, routeKey }) {
  const [open, setOpen] = useState(false);

  useEffect(() => { setOpen(false); }, [routeKey]);
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    const mq = window.matchMedia('(min-width: 1101px)');
    const onMq = (e) => { if (e.matches) setOpen(false); };
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => { document.removeEventListener('keydown', onKey); mq.removeEventListener('change', onMq); };
  }, [open]);

  return (
    <header className={'site-header' + (open ? ' open' : '')} id="siteHeader">
      <div className="container header-inner">
        <Link className="brand" to="/" aria-label="AGS – AIyyaaR Global Solutions, home">
          <img src={asset('logos/ags-logo-600.png')} alt="AGS logo" width="59" height="44" decoding="async" />
          <span className="brand-text">
            <strong aria-hidden="true"><b className="g">AI</b><b className="s">yyaa</b><b className="g">R</b></strong>
            <span>Global Solutions</span>
          </span>
        </Link>

        <button
          className="nav-toggle" id="navToggle" type="button"
          aria-expanded={open} aria-controls="primaryNav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="bar"></span><span className="bar"></span><span className="bar"></span>
        </button>

        <nav className="primary-nav" id="primaryNav" aria-label="Primary">
          <ul>
            {NAV.map(([key, label, to]) => (
              <li key={key}>
                <Link to={to} data-nav={key} className={active === key ? 'active' : undefined} aria-current={active === key ? 'page' : undefined}>
                  {label}
                </Link>
              </li>
            ))}
            <li className="nav-cta"><Link className="btn btn-gold btn-sm" to="/contact">Partner With Us</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
