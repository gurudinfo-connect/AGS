import emailjs from '@emailjs/browser';

/* Careers e-mail pipeline (EmailJS, browser only – no custom backend).
   All credentials come from Vite env variables (see .env.example). The EmailJS
   public key is designed to be public; protect it with Allowed Domains in the
   EmailJS dashboard. Nothing here logs candidate data or resumes. */

const env = import.meta.env;
const SERVICE_ID = env.VITE_EMAILJS_SERVICE_ID;
const PUBLIC_KEY = env.VITE_EMAILJS_PUBLIC_KEY;
const ADMIN_TEMPLATE_ID = env.VITE_EMAILJS_ADMIN_TEMPLATE_ID;
const CANDIDATE_TEMPLATE_ID = env.VITE_EMAILJS_CANDIDATE_TEMPLATE_ID;
const RECAPTCHA_SITE_KEY = env.VITE_RECAPTCHA_SITE_KEY || '';

/** Largest resume we will try to send. Match this to your EmailJS plan's attachment limit. */
const configuredResumeMB = Number(env.VITE_EMAILJS_MAX_ATTACHMENT_MB);
export const MAX_RESUME_MB = Number.isFinite(configuredResumeMB) && configuredResumeMB > 0
  ? Math.min(configuredResumeMB, 30) : 2;

export const ALLOWED_RESUME_EXT = /\.(pdf|docx?)$/i;
export const ALLOWED_RESUME_MIME = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

export const isEmailConfigured = () => Boolean(SERVICE_ID && PUBLIC_KEY && ADMIN_TEMPLATE_ID && CANDIDATE_TEMPLATE_ID);

/** Returns an error message for a bad resume, or '' when it is fine. */
export function validateResume(file) {
  if (!file) return 'Please attach your resume.';
  if (!ALLOWED_RESUME_EXT.test(file.name)) return 'Only PDF, DOC and DOCX files are accepted.';
  // Some browsers/OSes leave type empty for .doc/.docx, so only reject a *known wrong* type.
  if (file.type && !ALLOWED_RESUME_MIME.includes(file.type)) return 'Only PDF, DOC and DOCX files are accepted.';
  if (file.size === 0) return 'This file is empty. Please choose another resume.';
  if (file.size > MAX_RESUME_MB * 1024 * 1024) return `The file is larger than ${MAX_RESUME_MB} MB.`;
  return '';
}

export const formatSize = (bytes) => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`);

/* ---- Optional invisible reCAPTCHA v2 (only active when VITE_RECAPTCHA_SITE_KEY is set) ---- */
let recaptchaLoading = null;
function loadRecaptcha() {
  if (recaptchaLoading) return recaptchaLoading;
  recaptchaLoading = new Promise((resolve, reject) => {
    if (window.grecaptcha?.render) return window.grecaptcha.ready(resolve);
    window.__agsRecaptchaReady = () => window.grecaptcha.ready(resolve);
    const s = document.createElement('script');
    s.src = 'https://www.google.com/recaptcha/api.js?onload=__agsRecaptchaReady&render=explicit';
    s.async = true;
    s.onerror = () => { recaptchaLoading = null; reject(new Error('captcha-load')); };
    document.head.appendChild(s);
  });
  return recaptchaLoading;
}

let widgetId = null;
let pending = null;
/** Resolves with a fresh single-use token each call (each EmailJS request needs its own). */
async function getCaptchaToken() {
  if (!RECAPTCHA_SITE_KEY) return '';
  await loadRecaptcha();
  if (widgetId === null) {
    const holder = document.createElement('div');
    document.body.appendChild(holder);
    widgetId = window.grecaptcha.render(holder, {
      sitekey: RECAPTCHA_SITE_KEY,
      size: 'invisible',
      callback: (token) => pending?.resolve(token),
      'error-callback': () => pending?.reject(new Error('captcha')),
      'expired-callback': () => pending?.reject(new Error('captcha')),
    });
  }
  return new Promise((resolve, reject) => {
    pending = { resolve, reject };
    window.grecaptcha.reset(widgetId);
    window.grecaptcha.execute(widgetId);
  });
}

/** Maps an EmailJS / network failure to a safe, candidate-friendly reason code. */
function classify(err) {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return 'network';
  const status = err?.status;
  const text = String(err?.text || err?.message || '').toLowerCase();
  if (status === 413 || /size|too large|limit.*attach|attach.*limit/.test(text)) return 'attachment';
  if (status === 0 || /network|failed to fetch/.test(text)) return 'network';
  return 'failed';
}

export class EmailError extends Error {
  constructor(reason) { super(reason); this.reason = reason; }
}

/** EmailJS reads file inputs from a <form>; build a detached one so the original filename is kept. */
function buildAdminForm(fields, file, captchaToken) {
  const form = document.createElement('form');
  const add = (name, value) => {
    const i = document.createElement('input');
    i.type = 'hidden'; i.name = name; i.value = value ?? '';
    form.appendChild(i);
  };
  Object.entries(fields).forEach(([k, v]) => add(k, v));
  if (captchaToken) add('g-recaptcha-response', captchaToken);
  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.name = 'resume'; // must match the "Parameter name" of the attachment in the EmailJS template
  const dt = new DataTransfer();
  dt.items.add(file);
  fileInput.files = dt.files;
  form.appendChild(fileInput);
  return form;
}

/**
 * Sends the company notification (with resume), then the candidate confirmation.
 * Resolves { confirmationSent: boolean } once the company e-mail is accepted by EmailJS.
 * Throws EmailError('config' | 'attachment' | 'network' | 'failed') if the company e-mail fails.
 */
export async function sendApplication({ fields, file }) {
  if (!isEmailConfigured()) throw new EmailError('config');

  const submittedAt = new Date().toLocaleString('en-IN', {
    dateStyle: 'full', timeStyle: 'long', timeZone: 'Asia/Kolkata',
  });
  const subject = `New Job Application – ${fields.position_applied_for} – ${fields.candidate_name}`;

  // 1) Company notification + resume attachment.
  try {
    const token = await getCaptchaToken();
    const form = buildAdminForm({ ...fields, subject, submitted_at: submittedAt, resume_filename: file.name }, file, token);
    await emailjs.sendForm(SERVICE_ID, ADMIN_TEMPLATE_ID, form, { publicKey: PUBLIC_KEY });
  } catch (err) {
    throw new EmailError(err?.message === 'captcha' || err?.message === 'captcha-load' ? 'failed' : classify(err));
  }

  // 2) Candidate confirmation – only after the company e-mail was accepted.
  try {
    const token = await getCaptchaToken();
    await emailjs.send(
      SERVICE_ID,
      CANDIDATE_TEMPLATE_ID,
      {
        to_email: fields.candidate_email,
        candidate_name: fields.candidate_name,
        position_applied_for: fields.position_applied_for,
        department: fields.department,
        ...(token ? { 'g-recaptcha-response': token } : {}),
      },
      { publicKey: PUBLIC_KEY },
    );
    return { confirmationSent: true };
  } catch {
    return { confirmationSent: false };
  }
}
