import React, { useEffect, useRef, useState } from 'react';
import { Link } from '../router.jsx';
import Icon from '../components/Icon.jsx';
import { Field, StatusBox, useForm, isEmail, isPhone } from '../components/formUtils.jsx';
import { sendApplication, validateResume, formatSize, EmailError, MAX_RESUME_MB as MAX_MB } from '../services/emailService.js';

const DEPT_LABEL = { ATS: 'ATS – Technology', AHS: 'AHS – HR & Recruitment' };
const COOLDOWN_MS = 30000; // blocks rapid repeat submissions
let lastSubmitAt = 0;
const ERR_GENERIC = 'Unable to submit your application at the moment. Please try again later.';
const ERR_TEXT = {
  attachment: `Your resume could not be attached because it is too large to send. Please choose a smaller file (under ${MAX_MB} MB) and try again.`,
  network: 'Unable to submit your application. Please check your internet connection and try again.',
};
const INITIAL = {
  position_other: '', department: 'ATS', full_name: '', email: '', phone: '',
  experience_years: '', current_location: '', linkedin_url: '', message: '',
};

export default function ApplyForm({ jobs, selectedId }) {
  const fileRef = useRef(null);
  const sendingRef = useRef(false); // synchronous lock: state alone can lag behind rapid double-clicks
  const openedAt = useRef(Date.now());
  const [resume, setResume] = useState(null);
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState(null); // { confirmationSent } after a successful submission
  const f = useForm({ vacancy_id: String(selectedId || 0), ...INITIAL });
  const isGeneral = f.values.vacancy_id === '0';

  // Selecting a vacancy sets the department; deep links (?job=ID) pre-select it.
  useEffect(() => {
    f.setValues((v) => ({ ...v, vacancy_id: String(selectedId || 0) }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId]);
  useEffect(() => {
    const job = jobs.find((j) => String(j.id) === f.values.vacancy_id);
    if (job) f.setValues((v) => ({ ...v, department: job.department }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [f.values.vacancy_id]);

  const onPickFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const err = validateResume(file);
    if (err) {
      e.target.value = '';
      setResume(null);
      f.setErrors((x) => ({ ...x, resume: err }));
      return;
    }
    setResume(file);
    f.setErrors((x) => ({ ...x, resume: undefined }));
  };
  const removeFile = () => {
    setResume(null);
    if (fileRef.current) fileRef.current.value = '';
  };

  const submit = async (e) => {
    e.preventDefault();
    if (sendingRef.current) return; // already sending
    const v = f.values, errs = {};
    const file = resume;
    if (isGeneral && v.position_other.trim().length < 2) errs.position_other = 'Please tell us which role you are interested in.';
    if (v.full_name.trim().length < 2) errs.full_name = 'Please enter your full name.';
    if (!isEmail(v.email.trim())) errs.email = 'Please enter a valid email address.';
    if (!isPhone(v.phone.trim())) errs.phone = 'Please enter a valid phone number.';
    const exp = parseFloat(v.experience_years);
    if (Number.isNaN(exp) || exp < 0 || exp > 60) errs.experience_years = 'Please enter your years of experience (0–60).';
    if (!v.current_location.trim()) errs.current_location = 'Please enter your current location.';
    if (v.linkedin_url.trim() && !/^https?:\/\/([\w-]+\.)?linkedin\.com\/.+/i.test(v.linkedin_url.trim())) errs.linkedin_url = 'Please enter a valid LinkedIn URL.';
    const resumeErr = validateResume(file);
    if (resumeErr) errs.resume = resumeErr;
    f.setErrors(errs);
    if (Object.keys(errs).length) {
      f.setStatus({ type: 'error', message: 'Please check the highlighted fields.' });
      return;
    }

    // Anti-spam: honeypot field, implausibly fast submit, and a short cooldown between submissions.
    const honeypot = e.currentTarget.elements['company_website']?.value;
    if (honeypot || Date.now() - openedAt.current < 3000 || Date.now() - lastSubmitAt < COOLDOWN_MS) {
      f.setStatus({ type: 'error', message: ERR_GENERIC });
      return;
    }

    const job = jobs.find((j) => String(j.id) === v.vacancy_id);
    const role = job ? job.title : v.position_other.trim();
    sendingRef.current = true;
    setSending(true);
    f.setStatus(null);
    try {
      const { confirmationSent } = await sendApplication({
        file,
        fields: {
          candidate_name: v.full_name.trim(),
          candidate_email: v.email.trim(),
          phone: v.phone.trim(),
          position_applied_for: job ? role : `${role} (General Application)`,
          role_interested_in: role,
          department: DEPT_LABEL[v.department] || v.department,
          experience_years: `${v.experience_years} years`,
          current_location: v.current_location.trim(),
          linkedin_url: v.linkedin_url.trim() || 'Not provided',
          message: v.message.trim() || 'Not provided',
        },
      });
      lastSubmitAt = Date.now();
      // Success: reset the form and show the branded confirmation.
      f.setValues({ vacancy_id: String(selectedId || 0), ...INITIAL, department: job ? job.department : 'ATS' });
      f.setErrors({});
      removeFile();
      openedAt.current = Date.now();
      setResult({ confirmationSent });
      window.scrollTo({ top: document.getElementById('apply')?.offsetTop ?? 0, behavior: 'smooth' });
    } catch (err) {
      const reason = err instanceof EmailError ? err.reason : 'failed';
      f.setStatus({ type: 'error', message: ERR_TEXT[reason] || ERR_GENERIC });
    } finally {
      sendingRef.current = false;
      setSending(false);
    }
  };

  const backToCareers = () => {
    setResult(null);
    f.setStatus(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="section" id="apply" aria-labelledby="applyTitle">
      <div className="container"><div className="panel panel-wide">
        <header className="section-head">
          <p className="eyebrow">Apply</p>
          <h2 id="applyTitle">Job Application</h2>
          <p className="lead">Tell us about yourself and attach your resume. Your application is sent straight to our recruitment team.</p>
        </header>

        {result ? (
          <div className="card apply-success" role="status" aria-live="polite">
            <span className="apply-success-icon" aria-hidden="true"><Icon name="fa-solid fa-circle-check" /></span>
            <h3>Thank You for Applying!</h3>
            <p>Your application has been successfully submitted to AGS AIyyaaR Global Solutions.{result.confirmationSent
              ? ' A confirmation email will be sent to your registered email address.'
              : ' We were unable to send the confirmation email to your address, but our recruitment team has received your application.'}</p>
            <button type="button" className="btn btn-gold" onClick={backToCareers}><Icon name="fa-solid fa-arrow-left" /> <span className="btn-label">Back to Careers</span></button>
          </div>
        ) : (
        <form className="form card" id="applyForm" onSubmit={submit} noValidate>
          <StatusBox status={f.status} />
          <div className="hp-field" aria-hidden="true">
            <label htmlFor="app_company_website">Company website</label>
            <input type="text" id="app_company_website" name="company_website" tabIndex={-1} autoComplete="off" />
          </div>
          <div className="form-grid">
            <Field id="app_vacancy" label="Position Applied For" required full error={f.errors.vacancy_id}>
              <select id="app_vacancy" {...f.bind('vacancy_id')}>
                {jobs.map((j) => <option key={j.id} value={j.id}>{j.title} — {j.department} · {j.location}</option>)}
                <option value="0">General application (no specific opening)</option>
              </select>
            </Field>
            {isGeneral && (
              <Field id="app_position" label="Role you are interested in" required full error={f.errors.position_other}>
                <input type="text" id="app_position" maxLength={160} placeholder="e.g. Java Developer, Recruiter, HR Executive" {...f.bind('position_other')} />
              </Field>
            )}
            <Field id="app_department" label="Department" required>
              <select id="app_department" {...f.bind('department')}>
                <option value="ATS">ATS – Technology</option>
                <option value="AHS">AHS – HR &amp; Recruitment</option>
              </select>
            </Field>
            <Field id="app_name" label="Full Name" required error={f.errors.full_name}>
              <input type="text" id="app_name" maxLength={120} autoComplete="name" {...f.bind('full_name')} />
            </Field>
            <Field id="app_email" label="Email Address" required error={f.errors.email}>
              <input type="email" id="app_email" maxLength={190} autoComplete="email" {...f.bind('email')} />
            </Field>
            <Field id="app_phone" label="Phone Number" required error={f.errors.phone}>
              <input type="tel" id="app_phone" maxLength={30} autoComplete="tel" {...f.bind('phone')} />
            </Field>
            <Field id="app_exp" label="Years of Experience" required error={f.errors.experience_years}>
              <input type="number" id="app_exp" min="0" max="60" step="0.5" {...f.bind('experience_years')} />
            </Field>
            <Field id="app_loc" label="Current Location" required error={f.errors.current_location}>
              <input type="text" id="app_loc" maxLength={120} autoComplete="address-level2" {...f.bind('current_location')} />
            </Field>
            <Field id="app_linkedin" label="LinkedIn Profile" error={f.errors.linkedin_url}>
              <input type="url" id="app_linkedin" maxLength={255} placeholder="https://www.linkedin.com/in/your-name" {...f.bind('linkedin_url')} />
            </Field>
            <Field id="app_resume" label="Upload Resume" required full error={f.errors.resume}>
              <input type="file" id="app_resume" name="resume" ref={fileRef} hidden={!!resume} onChange={onPickFile} accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" />
              {resume && (
                <div className="file-chip">
                  <Icon name="fa-solid fa-file-lines" />
                  <span className="file-chip-name" title={resume.name}>{resume.name}</span>
                  <span className="file-chip-size">{formatSize(resume.size)}</span>
                  <button type="button" onClick={() => fileRef.current?.click()}>Replace</button>
                  <button type="button" onClick={removeFile} aria-label={`Remove ${resume.name}`}>Remove</button>
                </div>
              )}
              <span className="field-hint">PDF, DOC or DOCX · maximum {MAX_MB} MB</span>
            </Field>
            <Field id="app_msg" label="Additional Message" full error={f.errors.message}>
              <textarea id="app_msg" rows={4} maxLength={2000} {...f.bind('message')}></textarea>
            </Field>
          </div>
          <p className="form-note">Your details and resume are used only to assess your application. See our <Link to="/privacy-policy">Privacy Policy</Link>.</p>
          <button type="submit" className="btn btn-gold btn-block" disabled={sending} aria-busy={sending}><span className="btn-label">{sending ? 'Submitting…' : 'Submit Application'}</span> <Icon name={sending ? 'fa-solid fa-spinner fa-spin' : 'fa-solid fa-paper-plane'} /></button>
        </form>
        )}
      </div></div>
    </section>
  );
}
