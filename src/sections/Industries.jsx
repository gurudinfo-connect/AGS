import React from 'react';
import Icon from '../components/Icon.jsx';
import industries from '../data/industries.js';

// Decorative global network (kept subtle and behind the cards)
const gNodes = [[40,70],[120,40],[210,90],[300,50],[390,100],[470,60],[560,95],[70,170],[160,150],[260,185],[350,150],[450,190],[540,160],[100,250],[220,260],[330,245],[430,265],[520,240]];
const gEdges = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[0,7],[1,8],[2,8],[2,9],[3,10],[4,10],[5,11],[6,12],[7,8],[8,9],[9,10],[10,11],[11,12],[7,13],[8,13],[9,14],[10,15],[11,16],[12,17],[13,14],[14,15],[15,16],[16,17]];

export default function Industries() {
  return (
    <section id="industries" className="section" aria-labelledby="industriesTitle">
      <div className="container">
        <div className="panel panel-wide has-network">
          <svg className="global-network" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice" focusable="false" aria-hidden="true">
            {gEdges.map(([a, b], i) => (
              <line key={'e' + i} className="edge" style={{ '--i': i }} x1={gNodes[a][0]} y1={gNodes[a][1]} x2={gNodes[b][0]} y2={gNodes[b][1]} />
            ))}
            {gNodes.map(([x, y], i) => (
              <circle key={'n' + i} className="node" style={{ '--i': i }} cx={x} cy={y} r="3.2" />
            ))}
          </svg>
          <header className="section-head center reveal">
            <p className="eyebrow">Industries</p>
            <h2 id="industriesTitle">Empowering Businesses Across Industries</h2>
            <p className="lead">Technology and talent solutions shaped around the way different sectors work.</p>
          </header>
          <div className="grid industry-grid">
            {industries.map((ind) => (
              <article key={ind.name} className="industry-card card reveal">
                <span className="icon-badge round"><Icon name={ind.icon} /></span>
                <h3>{ind.name}</h3>
                {ind.description && <p>{ind.description}</p>}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
