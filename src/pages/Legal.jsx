import React from 'react';
import Breadcrumb from './Breadcrumb.jsx';
import site from '../data/site.js';

const updated = new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });

export function PrivacyPage() {
  return (
    <>
      <div className="page-top"></div>
      <section className="section"><div className="container"><div className="panel legal">
        <Breadcrumb trail={[['Privacy Policy']]} />
        <h1>Privacy Policy</h1>
        <p className="muted">Last updated: {updated}</p>
        <p>This policy explains how AGS – AIyyaaR Global Solutions (&ldquo;AGS&rdquo;, &ldquo;we&rdquo;) handles information you submit through this website.</p>
        <h2>Information we collect</h2>
        <ul>
          <li><strong>Enquiry form:</strong> name, company, e-mail, phone number, division and service of interest, and your message.</li>
          <li><strong>Job applications:</strong> name, e-mail, phone, experience, location, LinkedIn URL, your message and the resume you attach.</li>
          <li><strong>How forms are sent:</strong> this website does not store form data. When you submit a form, it opens your own e-mail app with the details filled in; nothing is sent until you press Send, and the message then reaches us through your e-mail provider.</li>
        </ul>
        <h2>How we use it</h2>
        <p>Enquiries are used to respond to you and to route your request to the right division (AIyyaaR Tech Solutions or AIyyaaR HR Solutions). Applications and resumes are used only to assess your suitability for current or future roles. We do not sell your information.</p>
        <h2>Retention and your rights</h2>
        <p>We keep information only as long as needed for the purposes above. You may ask us to access, correct or delete your information by writing to <a href={'mailto:' + site.ahs.email}>{site.ahs.email}</a> or <a href={'mailto:' + site.ats.email}>{site.ats.email}</a>.</p>
        <h2>Third-party websites</h2>
        <p>The division cards link to our official websites (<a href={site.ats.url} rel="noopener noreferrer" target="_blank">ATS</a> and <a href={site.ahs.url} rel="noopener noreferrer" target="_blank">AHS</a>), which have their own policies.</p>
        <p className="muted">This is a general template; have it reviewed against the laws that apply to your business before relying on it.</p>
      </div></div></section>
    </>
  );
}

export function TermsPage() {
  return (
    <>
      <div className="page-top"></div>
      <section className="section"><div className="container"><div className="panel legal">
        <Breadcrumb trail={[['Terms & Conditions']]} />
        <h1>Terms &amp; Conditions</h1>
        <p className="muted">Last updated: {updated}</p>
        <h2>Use of this website</h2>
        <p>By using this website you agree to use it lawfully and not to attempt to disrupt, probe or gain unauthorised access to it or to submit false, harmful or misleading information through its forms.</p>
        <h2>Information provided</h2>
        <p>Website content is provided for general information about AGS and its divisions, AIyyaaR Tech Solutions (ATS) and AIyyaaR HR Solutions (AHS). It is not an offer or a guarantee of any service, outcome or employment.</p>
        <h2>Job applications</h2>
        <p>Submitting an application does not create an employment relationship or guarantee an interview or offer. You confirm that the information and resume you submit are accurate and that you are entitled to share them.</p>
        <h2>Intellectual property</h2>
        <p>The AGS name, logo and website content belong to AGS or its licensors and may not be reproduced without permission.</p>
        <h2>Liability</h2>
        <p>To the extent permitted by law, AGS is not liable for losses arising from the use of, or inability to use, this website. External links are provided for convenience and we are not responsible for third-party sites.</p>
        <h2>Contact</h2>
        <p>Questions about these terms: <a href={'mailto:' + site.ahs.email}>{site.ahs.email}</a>.</p>
        <p className="muted">This is a general template; have it reviewed by a legal professional before relying on it.</p>
      </div></div></section>
    </>
  );
}
