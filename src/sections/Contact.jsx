import React, { useEffect } from 'react';
import { Link, useRoute } from '../router.jsx';
import Brand from '../components/Brand.jsx';
import Photo from '../components/Photo.jsx';
import Icon from '../components/Icon.jsx';
import { Field, StatusBox, useForm, isEmail, isPhone, openMail } from '../components/formUtils.jsx';
import site from '../data/site.js';
import services from '../data/services.js';
import { telHref } from '../utils.js';

const INTERESTS = ['ATS', 'AHS', 'Both'];

export default function Contact() {
  const { query } = useRoute();
  const qInterest = INTERESTS.includes(query.get('interest')) ? query.get('interest') : '';
  const qService = (query.get('service') || '').slice(0, 150);
  const f = useForm({ full_name: '', company_name: '', email: '', phone: '', interested_in: qInterest, service_required: qService, message: '' });

  // Pre-fill from "Enquire About This Service" links.
  useEffect(() => {
    f.setValues((v) => ({ ...v, interested_in: qInterest || v.interested_in, service_required: qService || v.service_required }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qInterest, qService]);

  const submit = (e) => {
    e.preventDefault();
    const v = f.values, errs = {};
    if (v.full_name.trim().length < 2) errs.full_name = 'Please enter your full name.';
    if (!isEmail(v.email.trim())) errs.email = 'Please enter a valid email address.';
    if (v.phone.trim() && !isPhone(v.phone.trim())) errs.phone = 'Please enter a valid phone number.';
    if (!INTERESTS.includes(v.interested_in)) errs.interested_in = 'Please choose a division.';
    if (v.message.trim().length < 10) errs.message = 'Please tell us a little more (at least 10 characters).';
    f.setErrors(errs);
    if (Object.keys(errs).length) {
      f.setStatus({ type: 'error', message: 'Please check the highlighted fields.' });
      document.getElementById('enq_' + { full_name: 'name', email: 'email', phone: 'phone', interested_in: 'interest', message: 'message' }[Object.keys(errs)[0]])?.focus();
      return;
    }
    const to = v.interested_in === 'ATS' ? [site.ats.email] : v.interested_in === 'AHS' ? [site.ahs.email] : [site.ats.email, site.ahs.email];
    const body = [
      `Name: ${v.full_name}`, `Company: ${v.company_name || '-'}`, `Email: ${v.email}`, `Phone: ${v.phone || '-'}`,
      `Interested in: ${v.interested_in}`, `Service required: ${v.service_required || '-'}`, '', v.message,
    ].join('\n');
    openMail(to, `Website enquiry – ${v.interested_in}${v.service_required ? ' – ' + v.service_required : ''}`, body);
    f.setStatus({ type: 'success', message: 'Thank you. Your e-mail app should now open with your enquiry ready to send. Press Send to deliver it, or write to us directly using the details on this page.' });
  };

  return (
    <section id="contact" className="section" aria-labelledby="contactTitle">
      <div className="container">
        <div className="panel panel-wide">
          <header className="section-head center reveal">
            <p className="eyebrow">Contact</p>
            <h2 id="contactTitle">{site.contactHeading}</h2>
            <p className="lead">{site.contactText}</p>
          </header>

          <figure className="city-banner reveal">
            <Photo name="bangalore-city" alt="Bangalore, the Silicon Valley of India: Vidhana Soudha and the city skyline at sunset" />
            <figcaption><Icon name="fa-solid fa-location-dot" /> <span><strong>Find us in Bangalore</strong> The Silicon Valley of India</span></figcaption>
          </figure>

          <div className="contact-layout">
            <aside className="contact-info reveal" aria-label="Contact details">
              <figure className="contact-photo">
                <Photo name="bangalore-office" alt="AGS team members working at their desks in the Bangalore office" />
                <figcaption><Icon name="fa-solid fa-location-dot" /> <span><strong>Our Bangalore Office</strong> Bengaluru, India &middot; Get in touch to arrange a visit.</span></figcaption>
              </figure>
              <article className="contact-card contact-ats">
                <h3><span className="dc-badge"><Icon name="fa-solid fa-microchip" /> ATS</span> <Brand text="AIyyaaR Tech Solutions" /></h3>
                <ul>
                  <li><Icon name="fa-solid fa-envelope" /><a href={'mailto:' + site.ats.email}>{site.ats.email}</a></li>
                  <li><Icon name="fa-solid fa-phone" /><a href={telHref(site.ats.phone)}>{site.ats.phone}</a></li>
                  <li><Icon name="fa-solid fa-globe" /><a href={site.ats.url} target="_blank" rel="noopener noreferrer">aiyyaartechsolutions.in</a></li>
                </ul>
              </article>
              <article className="contact-card contact-ahs">
                <h3><span className="dc-badge"><Icon name="fa-solid fa-user-tie" /> AHS</span> <Brand text="AIyyaaR HR Solutions" /></h3>
                <ul>
                  <li><Icon name="fa-solid fa-envelope" /><a href={'mailto:' + site.ahs.email}>{site.ahs.email}</a></li>
                  {site.ahs.emailSecondary && <li><Icon name="fa-solid fa-envelope" /><a href={'mailto:' + site.ahs.emailSecondary}>{site.ahs.emailSecondary}</a></li>}
                  <li><Icon name="fa-solid fa-phone" /><a href={telHref(site.ahs.phone)}>{site.ahs.phone}</a></li>
                  <li><Icon name="fa-solid fa-globe" /><a href={site.ahs.url} target="_blank" rel="noopener noreferrer">aiyyaarhrsolutions.in</a></li>
                </ul>
              </article>
            </aside>

            <form className="form card reveal" id="enquiryForm" onSubmit={submit} noValidate>
              <h3 className="form-title">Send an Enquiry</h3>
              <StatusBox status={f.status} />
              <div className="form-grid">
                <Field id="enq_name" label="Full Name" required error={f.errors.full_name}>
                  <input type="text" id="enq_name" maxLength={120} autoComplete="name" {...f.bind('full_name')} />
                </Field>
                <Field id="enq_company" label="Company Name" error={f.errors.company_name}>
                  <input type="text" id="enq_company" maxLength={150} autoComplete="organization" {...f.bind('company_name')} />
                </Field>
                <Field id="enq_email" label="Email" required error={f.errors.email}>
                  <input type="email" id="enq_email" maxLength={190} autoComplete="email" {...f.bind('email')} />
                </Field>
                <Field id="enq_phone" label="Phone Number" error={f.errors.phone}>
                  <input type="tel" id="enq_phone" maxLength={30} autoComplete="tel" {...f.bind('phone')} />
                </Field>
                <Field id="enq_interest" label="Interested In" required error={f.errors.interested_in}>
                  <select id="enq_interest" {...f.bind('interested_in')}>
                    <option value="" disabled>Select a division</option>
                    <option value="ATS">ATS – AIyyaaR Tech Solutions</option>
                    <option value="AHS">AHS – AIyyaaR HR Solutions</option>
                    <option value="Both">Both</option>
                  </select>
                </Field>
                <Field id="enq_service" label="Service Required" error={f.errors.service_required}>
                  <input type="text" id="enq_service" maxLength={150} list="serviceOptions" placeholder="Choose or type a service" {...f.bind('service_required')} />
                  <datalist id="serviceOptions">{services.map((s) => <option key={s.slug} value={s.title}></option>)}</datalist>
                </Field>
                <Field id="enq_message" label="Message" required full error={f.errors.message}>
                  <textarea id="enq_message" rows={5} maxLength={3000} {...f.bind('message')}></textarea>
                </Field>
              </div>
              <p className="form-note">By sending this enquiry you agree to our <Link to="/privacy-policy">Privacy Policy</Link>.</p>
              <button type="submit" className="btn btn-gold btn-block"><span className="btn-label">Send Enquiry</span> <Icon name="fa-solid fa-paper-plane" /></button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
