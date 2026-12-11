import React, { useState } from 'react';
import { Link, useRoute } from '../router.jsx';
import Icon from '../components/Icon.jsx';
import { asset } from '../utils.js';
import documents from '../data/baridDocuments.json';
import { groups, faqs, baridHelpRoot as helpRoot } from '../data/baridHelp.js';
import '../styles/sendme-help.css';

import { reviewManual, reviewImages } from '#barid-review-assets';
const byId = Object.fromEntries(documents.map(doc => [doc.id, doc]));
const docRoute = doc => `${helpRoot}/${doc.slug}`;
const match = (value, query) => query.toLowerCase().trim().split(/\s+/).every(word => value.toLowerCase().includes(word));
const warning = 'Guide edition: December 2026. Features depend on your role, organization configuration and deployed version.';
function DocLink({doc, children, ...props}) { return <Link to={docRoute(doc)} {...props}>{children || doc.title}</Link>; }
function DocumentList({items}) {return <ul className="sh-list">{items.map(doc => <li key={doc.id}><DocLink doc={doc}><span className="sh-doc-number">{doc.id}</span><span>{doc.title}</span><Icon name="fa-solid fa-chevron-right" /></DocLink></li>)}</ul>;}
function FAQList({items}) {return <div className="sh-faq-list">{items.map(faq => <details key={faq.q}><summary>{faq.q}<Icon name="fa-solid fa-chevron-down" /></summary><div className="sh-answer"><p>{faq.a}</p><p className="sh-related-label">Related user guides</p><ul>{faq.ids.map(id => <li key={id}><DocLink doc={byId[id]} /></li>)}</ul></div></details>)}</div>;}
export default function BaridHelp() {
  const {path} = useRoute();
  const segment = path.slice(helpRoot.length).replace(/^\//,'');
  const active = documents.find(doc => doc.slug === segment);
  const isFaq = segment === 'faq';
  const isDirectory = segment === 'documents';
  const isHome = !segment;
  const [query, setQuery] = useState('');
  const [mobileNav, setMobileNav] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');
  const searching = !!query.trim();
  const results = documents.filter(doc => match(doc.title + ' ' + doc.paragraphs.map(p=>p.text).join(' '), query));
  const faqResults = faqs.filter(faq => match(faq.q+' '+faq.a, query));
  const title = searching ? 'Search results' : active ? active.title : isFaq ? 'Frequently asked questions' : isDirectory ? 'All user documents' : isHome ? 'How can we help you?' : 'Article not found';
  async function copyLink() {
    try { await navigator.clipboard.writeText(window.location.href); setCopyStatus('Link copied'); }
    catch { setCopyStatus('Copy the URL from your browser address bar.'); }
  }
  return <div className="sh-shell bh-shell">
    <a className="sh-skip" href="#sh-main" onClick={e=>{e.preventDefault();document.getElementById('sh-main')?.focus();}}>Skip to help content</a>
    <header className="sh-header">
      <button className="sh-menu" aria-expanded={mobileNav} aria-controls="sh-navigation" aria-label="Toggle help navigation" onClick={()=>setMobileNav(v=>!v)}><Icon name="fa-solid fa-bars" /></button>
      <Link className="sh-brand" to={helpRoot}><img src={asset('logos/barid-logo.webp')} alt="Barid-IN logo" width="132" height="48" /><span>Help Center</span></Link>
      <div className="sh-search"><Icon name="fa-solid fa-magnifying-glass" /><input type="search" aria-label="Search help articles" placeholder="Search help articles…" value={query} onChange={e=>setQuery(e.target.value)} /></div>
      <Link className="sh-back" to="/services"><Icon name="fa-solid fa-arrow-left" /> <span>AGS Services</span></Link>
    </header>
    <div className="sh-layout">
      <nav id="sh-navigation" className={'sh-sidebar'+(mobileNav?' is-open':'')} aria-label="Help Center categories">
        <Link to={helpRoot} className={'sh-nav-top'+(isHome?' selected':'')} aria-current={isHome?'page':undefined}><Icon name="fa-solid fa-house" /> Help Center home</Link>
        <Link to={`${helpRoot}/documents`} className={'sh-nav-top'+(isDirectory?' selected':'')} aria-current={isDirectory?'page':undefined}><Icon name="fa-solid fa-book" /> All user documents <span className="sh-count">{documents.length}</span></Link>
        <Link to={`${helpRoot}/faq`} className={'sh-nav-top'+(isFaq?' selected':'')} aria-current={isFaq?'page':undefined}><Icon name="fa-solid fa-circle-question" /> FAQs</Link>
        <div className="sh-nav-divider">Browse topics</div>
        {groups.map(group=><details className="sh-category" key={group.name} open={group.ids.includes(active?.id) || undefined}><summary><span className="sh-category-icon"><Icon name={'fa-solid '+group.icon} /></span><span>{group.name}</span><Icon name="fa-solid fa-chevron-down" /></summary><ul>{group.ids.map(id=><li key={id}><DocLink doc={byId[id]} className={active?.id===id?'selected':undefined} aria-current={active?.id===id?'page':undefined}/></li>)}</ul></details>)}
        <div className="sh-nav-note">Barid-IN • AIyyaaR Global Solutions LLP<br/>User & administrator manual</div>
      </nav>
      <main id="sh-main" tabIndex={-1} className="sh-main">
        <div className="sh-content">
          <div className="sh-crumb"><Link to={helpRoot}>Help Center</Link>{!isHome && <><span> / </span><span>{active?'User documents':isFaq?'FAQs':isDirectory?'User documents':'Article'}</span></>}</div>
          <div className="sh-title-row"><h1>{title}</h1>{!searching && !isHome && <button className="sh-action" onClick={copyLink}><Icon name="fa-solid fa-link" /> Copy link</button>}</div>
          <p className="sh-copy-status" role="status">{copyStatus}</p>
          <div className="sh-warning" role="note"><Icon name="fa-solid fa-circle-info" /><span>{warning}</span></div>
          {reviewManual && <div className="sh-warning" role="note">Internal review only: original screenshots and Word manual may contain employee or test-workspace details. Do not publish this preview.</div>}
          {(isHome || isDirectory) && !searching && <div className="bh-links"><a className="sh-action" href="https://barid-in.onrender.com" target="_blank" rel="noopener noreferrer">Open Barid-IN <Icon name="fa-solid fa-arrow-up-right-from-square" /></a><a className="sh-action" href="https://barid-in-website.onrender.com/" target="_blank" rel="noopener noreferrer">Product website</a><a className="sh-action" href={asset('barid-user-guide.txt')} download="Barid-IN_User_Guide.txt"><Icon name="fa-solid fa-download" /> Download text guide</a>{reviewManual && <a className="sh-action" href={reviewManual} download="Barid-IN_User_Administrator_Manual.docx">Download illustrated manual (review)</a>}</div>}
          {searching ? <><p aria-live="polite">{results.length} document{results.length===1?'':'s'} and {faqResults.length} FAQ{faqResults.length===1?'':'s'} found for “{query}”.</p>{results.length>0&&<><h2>User documents</h2><DocumentList items={results}/></>}{faqResults.length>0&&<><h2>FAQs</h2><FAQList items={faqResults}/></>}{!results.length&&!faqResults.length&&<p>Try a different keyword, such as ticket, SLA, meeting or email.</p>}</> : active ? <>
            <p className="bh-edition">Chapter {active.id} · Original manual page {active.page}</p>
            {reviewManual && <a className="sh-action sh-download" href={reviewManual} download="Barid-IN_User_Administrator_Manual.docx"><Icon name="fa-solid fa-download" /> Download full illustrated manual (review)</a>}
            {reviewImages[active.image] && <figure className="bh-figure"><img src={reviewImages[active.image]} alt={active.caption || active.title} loading="lazy" /><figcaption>{active.caption}</figcaption></figure>}
            <article className="sh-article" aria-label={active.title}>{active.paragraphs.map((p,i)=>p.style==='Heading1'?<h2 key={i}>{p.text}</h2>:p.style==='Heading2'?<h3 key={i}>{p.text}</h3>:p.style==='Title'?<p className="sh-document-brand" key={i}>{p.text}</p>:<p key={i} className={p.style==='Subtitle'?'sh-subtitle':undefined}>{p.text}</p>)}</article>
            <h2>Related documents</h2><DocumentList items={groups.find(group=>group.ids.includes(active.id)).ids.filter(id=>id!==active.id).map(id=>byId[id])}/><Link to={`${helpRoot}/faq`}>Browse frequently asked questions</Link>
          </> : isFaq ? <><p>Answers are based on the supplied user and administrator manual. Availability may depend on your organization and permissions.</p><FAQList items={faqs}/></> : isDirectory ? <><p>Read all {documents.length} chapters of the supplied user and administrator manual online.</p><DocumentList items={documents}/></> : isHome ? <><p className="sh-intro">Find step-by-step guides for ticketing, employee self-service, collaboration, scheduling, email notifications and administration.</p><div className="sh-feature-grid"><Link to={`${helpRoot}/documents`}><Icon name="fa-solid fa-book-open" /><strong>User documents</strong><span>Browse all {documents.length} chapters</span></Link><Link to={`${helpRoot}/faq`}><Icon name="fa-solid fa-circle-question" /><strong>Frequently asked questions</strong><span>Find answers by topic</span></Link></div><h2>Popular documents</h2><DocumentList items={['01','10','13','14','34','41'].map(id=>byId[id])}/><h2>Frequently asked questions</h2><FAQList items={faqs.slice(0,4)}/><Link className="sh-all-faq" to={`${helpRoot}/faq`}>View all FAQs <Icon name="fa-solid fa-arrow-right" /></Link></> : <p>This help article could not be found. <Link to={`${helpRoot}/documents`}>Browse all documents.</Link></p>}
          {active && <nav className="bh-next" aria-label="Chapter navigation">{documents[Number(active.id)-2] && <DocLink doc={documents[Number(active.id)-2]}>← Previous chapter</DocLink>}{documents[Number(active.id)] && <DocLink doc={documents[Number(active.id)]}>Next chapter →</DocLink>}</nav>}
          <footer className="sh-footer"><span>AIyyaaR Global Solutions LLP · Barid-IN</span><Link to="/services">Return to AGS Services</Link></footer>
        </div>
      </main>
    </div>
  </div>;
}
