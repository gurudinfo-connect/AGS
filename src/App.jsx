import React, { useEffect, lazy, Suspense } from 'react';
import { RouterProvider, useRoute } from './router.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import { useReveal, useScrollState, usePointerEffects } from './hooks/useEffects.js';
import { SITE_NAME } from './data/site.js';
import services from './data/services.js';
import { helpPreviewEnabled, helpRoot } from './data/sendmeHelp.js';
import { baridHelpRoot } from './data/baridHelp.js';
const BaridHelp = lazy(() => import('./pages/BaridHelp.jsx'));
const SendmeHelp = helpPreviewEnabled ? lazy(() => import('#sendme-help-page')) : null;

import Home from './pages/Home.jsx';
import AboutPage from './pages/About.jsx';
import DivisionsPage from './pages/Divisions.jsx';
import ServicesPage from './pages/Services.jsx';
import ServiceDetail from './pages/ServiceDetail.jsx';
import IndustriesPage from './pages/Industries.jsx';
import Careers from './pages/Careers.jsx';
import ContactPage from './pages/Contact.jsx';
import { PrivacyPage, TermsPage } from './pages/Legal.jsx';

const meta = (title, description, nav, body = 'page-inner') => ({ title, description, nav, body });

const ROUTES = {
  '/': { Page: Home, ...meta(`${SITE_NAME} | IT Services & HR Solutions`, 'AGS – AIyyaaR Global Solutions unites AIyyaaR Tech Solutions (IT services) and AIyyaaR HR Solutions (recruitment & workforce) to help businesses transform, grow and succeed.', 'home', 'page-home') },
  '/about': { Page: AboutPage, ...meta('About AGS | AIyyaaR Global Solutions', 'Learn how AGS – AIyyaaR Global Solutions connects businesses with the right technology and the right talent through its ATS and AHS divisions.', 'about') },
  '/divisions': { Page: DivisionsPage, ...meta(`Our Divisions | ${SITE_NAME}`, 'Two specialised divisions under AGS: AIyyaaR Tech Solutions (IT services & digital transformation) and AIyyaaR HR Solutions (recruitment & workforce solutions).', 'divisions') },
  '/services': { Page: ServicesPage, ...meta(`Services | ${SITE_NAME}`, 'Technology solutions from ATS (software development, testing, AMS & IT support, AI & data analytics, cloud & DevOps, cybersecurity, consulting, staffing) and HR solutions from AHS.', 'services') },
  '/industries': { Page: IndustriesPage, ...meta(`Industries We Serve | ${SITE_NAME}`, 'Technology and talent solutions for information technology, banking, healthcare, manufacturing, logistics, education, retail, hospitality, pharmaceuticals, telecom, infrastructure and business services.', 'industries') },
  '/careers': { Page: Careers, ...meta(`Careers | ${SITE_NAME}`, 'Explore technology (ATS) and HR & recruitment (AHS) career opportunities at AGS – AIyyaaR Global Solutions and apply online.', 'careers') },
  '/contact': { Page: ContactPage, ...meta('Contact AGS | AIyyaaR Global Solutions', 'Get in touch with AGS – AIyyaaR Global Solutions for IT services, recruitment and workforce solutions. Send an enquiry to AIyyaaR Tech Solutions or AIyyaaR HR Solutions.', 'contact') },
  '/privacy-policy': { Page: PrivacyPage, ...meta(`Privacy Policy | ${SITE_NAME}`, 'How AGS – AIyyaaR Global Solutions collects, uses and protects information submitted through this website.', '') },
  '/terms': { Page: TermsPage, ...meta(`Terms & Conditions | ${SITE_NAME}`, 'Terms and conditions for using the AGS – AIyyaaR Global Solutions website.', '') },
};

function resolve(path) {
  if (path === baridHelpRoot || path.startsWith(baridHelpRoot + '/')) return { Page: BaridHelp, ...meta('Barid-IN Help Center | AGS', 'Barid-IN user and administrator guides and FAQs.', 'services', 'page-sendme-help'), standalone: true }; 
  if (helpPreviewEnabled && (path === helpRoot || path.startsWith(helpRoot + '/'))) {
    return { Page: SendmeHelp, ...meta('Send ME/U Help Center | AGS', 'Send ME/U user documents and FAQs — internal review preview.', 'services', 'page-sendme-help'), standalone: true };
  }
  if (ROUTES[path]) return ROUTES[path];
  if (path.startsWith('/service/')) {
    const svc = services.find((s) => s.slug === decodeURIComponent(path.split('/')[2] || ''));
    return {
      Page: ServiceDetail, nav: 'services', body: 'page-inner',
      title: svc ? `${svc.title} | ${SITE_NAME}` : `Service not found | ${SITE_NAME}`,
      description: svc ? svc.short : 'This service could not be found.',
    };
  }
  return { Page: ServiceDetail, nav: '', body: 'page-inner', title: `Page not found | ${SITE_NAME}`, description: '' };
}

function Shell() {
  const { path, query, anchor } = useRoute();
  const route = resolve(path);
  const routeKey = path + '?' + query.toString();
  const { Page } = route;

  useEffect(() => {
    document.title = route.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', route.description);
    document.body.className = route.body;
  }, [route.title, route.description, route.body]);

  // Scroll to the in-page anchor, or to the top on a new page.
  useEffect(() => {
    if (anchor) {
      const t = setTimeout(() => document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [routeKey, anchor]);

  useReveal(routeKey);
  useScrollState(routeKey);
  usePointerEffects(routeKey);

  if (route.standalone) return <Suspense fallback={<div style={{padding:24}}>Loading Help Center…</div>}><Page key={routeKey} /></Suspense>;

  return (
    <>
      <div className="bg-fixed" aria-hidden="true"></div>
      <div className="bg-veil" aria-hidden="true"></div>
      <div className="cursor-glow" aria-hidden="true"></div>
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to main content</a>
      <Header active={route.nav} routeKey={routeKey} />
      <main id="main" tabIndex={-1}>
        <Page key={routeKey} />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <Shell />
    </RouterProvider>
  );
}
