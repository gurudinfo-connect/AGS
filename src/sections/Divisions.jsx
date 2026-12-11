import React from 'react';
import { Link } from '../router.jsx';
import Brand from '../components/Brand.jsx';
import Icon from '../components/Icon.jsx';
import site from '../data/site.js';
import services from '../data/services.js';
import { asset } from '../utils.js';

const atsNodes = [[60,60],[150,30],[250,70],[340,40],[110,140],[220,160],[320,130],[70,240],[180,250],[290,240],[370,220]];
const atsEdges = [[0,1],[1,2],[2,3],[0,4],[1,4],[2,5],[4,5],[5,6],[3,6],[4,7],[5,8],[7,8],[8,9],[6,9],[9,10],[6,10],[2,6]];
const ahsNodes = [[70,50],[170,80],[270,40],[350,90],[40,150],[130,170],[230,140],[330,180],[80,250],[190,240],[300,250]];
const ahsEdges = [[0,1],[1,2],[2,3],[0,4],[1,5],[1,6],[2,6],[3,7],[4,5],[5,6],[6,7],[5,8],[5,9],[6,9],[7,10],[9,10],[8,9]];
const codeTokens = ['</>', '{ }', '01', '=>', '[ ]', 'fn()', '0x1F', 'API', '&&', '//', '#!', '</>'];

const ahsServices = [
  ['fa-solid fa-laptop-code', 'IT Staffing'], ['fa-solid fa-user-group', 'Non-IT Staffing'],
  ['fa-solid fa-user-tie', 'Recruitment Solutions'], ['fa-solid fa-bullseye', 'Talent Acquisition'],
  ['fa-solid fa-people-group', 'Workforce Solutions'], ['fa-solid fa-handshake', 'HR Consulting'],
  ['fa-solid fa-id-badge', 'Talent Management'], ['fa-solid fa-industry', 'Industry-Specific Hiring'],
  ['fa-solid fa-magnifying-glass', 'Candidate Sourcing'], ['fa-solid fa-headset', 'Recruitment Support'],
];

/** Decorative network graphic. */
function NetworkSvg({ nodes, edges, people }) {
  return (
    <svg className="dc-network" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" focusable="false" aria-hidden="true">
      {edges.map(([a, b], i) => (
        <line key={'e' + i} className="edge" style={{ '--i': i }} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />
      ))}
      {nodes.map(([x, y], i) =>
        people ? (
          <g key={'n' + i} className="node person" style={{ '--i': i }} transform={`translate(${x} ${y})`}>
            <circle cx="0" cy="-5" r="5" /><path d="M-9 9a9 9 0 0 1 18 0z" />
          </g>
        ) : (
          <circle key={'n' + i} className="node" style={{ '--i': i }} cx={x} cy={y} r="4" />
        )
      )}
    </svg>
  );
}

/** AGS parent card + two division gateway cards (AHS left, ATS right). Cards link to the official sites. */
export default function Divisions() {
  const atsServices = services.filter((s) => s.division === 'ATS').map((s) => [s.icon, s.title]);
  return (
    <section id="divisions" className="section" aria-labelledby="divisionsTitle">
      <div className="container">
        <div className="panel panel-wide">
          <header className="section-head center reveal">
            <p className="eyebrow">Our Divisions</p>
            <h2 id="divisionsTitle">Explore Our Business Divisions</h2>
            <p className="lead">Two specialized divisions. One unified vision. Complete business solutions.</p>
          </header>

          <div className="division-grid">
            <Link className="division-card division-ags reveal" to="/about" aria-label="AGS – AIyyaaR Global Solutions, the parent company of both divisions">
              <span className="dc-border" aria-hidden="true"></span>
              <span className="dc-content dc-ags-content">
                <img className="dc-ags-logo" src={asset('logos/ags-logo-600.png')} alt="" width="118" height="88" loading="lazy" decoding="async" />
                <span className="dc-ags-text">
                  <span className="dc-ags-name"><Brand text="AIyyaaR" /> <span className="bn-gs">Global Solutions</span></span>
                  <span className="dc-ags-sub">AGS &middot; One group. Two divisions.</span>
                  <span className="dc-ags-divs">
                    <span><b>ATS</b> &middot; IT Services &amp; Development &mdash; <Brand text="AIyyaaR Tech Solutions" /></span>
                    <span><b>AHS</b> &middot; HR &amp; Workforce Solutions &mdash; <Brand text="AIyyaaR HR Solutions" /></span>
                  </span>
                </span>
              </span>
            </Link>

            <a className="division-card division-ahs tilt reveal" href={site.ahs.url} target="_blank" rel="noopener noreferrer"
               aria-label="Explore AHS – AIyyaaR HR Solutions (opens the official website in a new tab)">
              <span className="dc-border" aria-hidden="true"></span>
              <span className="dc-glow" aria-hidden="true"></span>
              <span className="dc-fx" aria-hidden="true"><NetworkSvg nodes={ahsNodes} edges={ahsEdges} people /></span>
              <span className="dc-content">
                <span className="dc-top">
                  <img className="dc-logo" src={asset('logos/ahs-logo.png')} alt="AHS logo" width="150" height="100" loading="lazy" decoding="async" />
                  <span className="dc-brand"><Brand text="AIyyaaR HR Solutions" /></span>
                </span>
                <span className="dc-category">Human Resources &amp; Workforce Solutions</span>
                <h3 className="dc-title">The Right Talent. The Right Opportunities.</h3>
                <p className="dc-desc">Connecting organizations with skilled professionals through strategic recruitment, workforce management and human resource solutions designed to support business growth.</p>
                <ul className="dc-services">
                  {ahsServices.map(([icon, label]) => <li key={label}><Icon name={icon} />{label}</li>)}
                </ul>
                <span className="btn btn-gold dc-btn">Explore AHS <Icon name="fa-solid fa-arrow-right" /></span>
              </span>
            </a>

            <a className="division-card division-ats tilt reveal" href={site.ats.url} target="_blank" rel="noopener noreferrer"
               aria-label="Explore ATS – AIyyaaR Tech Solutions (opens the official website in a new tab)">
              <span className="dc-border" aria-hidden="true"></span>
              <span className="dc-glow" aria-hidden="true"></span>
              <span className="dc-fx" aria-hidden="true">
                <NetworkSvg nodes={atsNodes} edges={atsEdges} />
                <span className="code-particles">
                  {codeTokens.map((tok, i) => (
                    <span key={i} style={{ '--x': ((i * 37 + 9) % 90) + '%', '--d': ((i * 1.7) % 9).toFixed(1) + 's', '--t': 10 + (i % 5) * 2 + 's' }}>{tok}</span>
                  ))}
                </span>
              </span>
              <span className="dc-content">
                <span className="dc-top">
                  <img className="dc-logo" src={asset('logos/ats-logo.png')} alt="ATS logo" width="150" height="100" loading="lazy" decoding="async" />
                  <span className="dc-brand"><Brand text="AIyyaaR Tech Solutions" /></span>
                </span>
                <span className="dc-category">IT Services &amp; Digital Transformation</span>
                <h3 className="dc-title">Technology That Moves Your Business Forward.</h3>
                <p className="dc-desc">From custom software development to intelligent automation, cloud infrastructure and IT consulting, our technology division delivers solutions that help businesses innovate, optimize and scale.</p>
                <ul className="dc-services">
                  {atsServices.map(([icon, label]) => <li key={label}><Icon name={icon} />{label}</li>)}
                </ul>
                <span className="btn btn-blue dc-btn">Explore ATS <Icon name="fa-solid fa-arrow-right" /></span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
