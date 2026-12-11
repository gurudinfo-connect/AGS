import React from 'react';
import { Link, useRoute } from '../router.jsx';
import Icon from '../components/Icon.jsx';
import Breadcrumb from './Breadcrumb.jsx';
import CareersLife from '../sections/CareersLife.jsx';
import ApplyForm from '../sections/ApplyForm.jsx';
import { vacancies } from '../data/site.js';

const today = () => new Date().toISOString().slice(0, 10);
const fmtDate = (d) => new Date(d + 'T00:00:00').toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

export default function Careers() {
  const { query } = useRoute();
  const deptQ = (query.get('dept') || '').toUpperCase();
  const dept = deptQ === 'ATS' || deptQ === 'AHS' ? deptQ : '';
  // Open vacancies only: closed dates drop off automatically.
  const allJobs = vacancies.filter((j) => !j.closingDate || j.closingDate >= today());
  const jobs = dept ? allJobs.filter((j) => j.department === dept) : allJobs;
  const jobParam = parseInt(query.get('job') || '0', 10);
  const selectedId = allJobs.some((j) => j.id === jobParam) ? jobParam : 0;
  const skills = (s) => String(s || '').split(',').map((x) => x.trim()).filter(Boolean);

  return (
    <>
      <div className="page-top"></div>
      <section className="section" aria-labelledby="careersPageTitle">
        <div className="container"><div className="panel panel-wide">
          <Breadcrumb trail={[['Careers']]} />
          <header className="section-head page-head">
            <p className="eyebrow">Careers</p>
            <h1 id="careersPageTitle">Build Your Future With AGS</h1>
            <p className="lead">At AGS, we believe that great organizations are built by talented people. Whether your expertise is in technology or human resources, discover opportunities to learn, contribute and grow with us.</p>
          </header>

          <div className="grid grid-2 career-cards">
            <article className="card career-card career-ats">
              <span className="icon-badge"><Icon name="fa-solid fa-laptop-code" /></span>
              <h3>Technology Careers – ATS</h3>
              <p>Explore opportunities in software development, testing, IT support, AI, data analytics and other technology domains.</p>
              <Link className="btn btn-blue" to="/careers?dept=ATS#openings">Explore Technology Careers <Icon name="fa-solid fa-arrow-right" /></Link>
            </article>
            <article className="card career-card career-ahs">
              <span className="icon-badge gold"><Icon name="fa-solid fa-people-group" /></span>
              <h3>HR &amp; Recruitment Careers – AHS</h3>
              <p>Explore opportunities in recruitment, talent acquisition, HR operations, staffing and business development.</p>
              <Link className="btn btn-gold" to="/careers?dept=AHS#openings">Explore HR Careers <Icon name="fa-solid fa-arrow-right" /></Link>
            </article>
          </div>

          <h2 className="subhead" id="openings"><Icon name="fa-solid fa-briefcase" /> Current Opportunities</h2>
          <nav className="filter-bar" aria-label="Filter openings by division">
            <Link to="/careers#openings" className={dept === '' ? 'on' : ''}>All</Link>
            <Link to="/careers?dept=ATS#openings" className={dept === 'ATS' ? 'on' : ''}>ATS · Technology</Link>
            <Link to="/careers?dept=AHS#openings" className={dept === 'AHS' ? 'on' : ''}>AHS · HR &amp; Recruitment</Link>
          </nav>

          {jobs.length > 0 ? (
            <div className="job-list">
              {jobs.map((job) => (
                <details className="job-card" id={'job-' + job.id} key={job.id} open={selectedId === job.id || undefined}>
                  <summary>
                    <span className="job-main">
                      <span className={'dept-pill dept-' + job.department.toLowerCase()}>{job.department}</span>
                      <h3>{job.title}</h3>
                      <span className="job-meta">
                        <span><Icon name="fa-solid fa-location-dot" /> {job.location}</span>
                        <span><Icon name="fa-regular fa-clock" /> {job.employmentType}</span>
                        {job.experience && <span><Icon name="fa-solid fa-medal" /> {job.experience}</span>}
                        {job.closingDate && <span><Icon name="fa-regular fa-calendar" /> Apply by {fmtDate(job.closingDate)}</span>}
                      </span>
                    </span>
                    <span className="job-actions">
                      <Link className="btn btn-gold btn-sm" to={`/careers?job=${job.id}#apply`}>Apply Now</Link>
                      <Icon name="fa-solid fa-chevron-down toggle" />
                    </span>
                  </summary>
                  <div className="job-body">
                    <p style={{ whiteSpace: 'pre-line' }}>{job.description}</p>
                    {skills(job.skills).length > 0 && (
                      <ul className="chip-list" aria-label="Required skills">{skills(job.skills).map((s) => <li key={s}>{s}</li>)}</ul>
                    )}
                  </div>
                </details>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Icon name="fa-regular fa-folder-open" />
              <p>There are no openings published{dept ? ' for this division' : ''} at the moment. Please check back soon &mdash; you can also submit a general application below.</p>
            </div>
          )}
        </div></div>
      </section>
      <CareersLife />
      <ApplyForm jobs={allJobs} selectedId={selectedId} />
    </>
  );
}
