# EmailJS dashboard setup (one-time)

Dashboard: https://dashboard.emailjs.com

## 0. Plan check (important)
EmailJS attachments are **not available on the Free plan**. Per-request attachment limits depend on the plan
(roughly Personal 500 KB · Professional 2 MB · Business 30 MB – confirm on emailjs.com/pricing).
Set `VITE_EMAILJS_MAX_ATTACHMENT_MB` in `.env` to a value **at or below** your plan's limit, otherwise
large resumes are rejected by EmailJS and the candidate sees a "file too large" message.

## 1. Email Service
Email Services → Add New Service (Gmail / Outlook / SMTP for your AGS mailbox) → copy the **Service ID**.

## 2. Template 1 – Company Notification
Email Templates → Create New Template.
- **To Email:** your AGS recruitment address (typed in directly – do NOT use a variable here)
- **Reply To:** `{{candidate_email}}`  (so HR can reply straight to the candidate)
- **From Name:** `AGS Careers Website`
- **Subject:** `New Job Application – {{position_applied_for}} – {{candidate_name}}`
- **Content:** switch to *Code editor* and paste `company-notification.html`
- **Attachments tab → Add attachment → "File from form input"** (a.k.a. *Variable attachment from form*):
  - Parameter name: `resume`   ← must be exactly this
  - (filename is taken from the uploaded file)
- Save → copy the **Template ID** → `VITE_EMAILJS_ADMIN_TEMPLATE_ID`

## 3. Template 2 – Candidate Confirmation
- **To Email:** `{{to_email}}`
- **From Name:** `HR & Recruitment Team – AGS AIyyaaR Global Solutions`
- **Reply To:** your HR address
- **Subject:** `Thank You for Applying – AGS AIyyaaR Global Solutions`
- **Content:** Code editor → paste `candidate-confirmation.html`
- No attachments.
- Save → copy the **Template ID** → `VITE_EMAILJS_CANDIDATE_TEMPLATE_ID`

Variables sent by the site: `to_email, candidate_name, position_applied_for, department` (template 2) and
`candidate_name, candidate_email, phone, position_applied_for, role_interested_in, department, experience_years,
current_location, linkedin_url, message, resume_filename, submitted_at, subject` + the `resume` file (template 1).

## 4. Public key
Account → General → **Public Key** → `VITE_EMAILJS_PUBLIC_KEY`.

## 5. Security (do all three)
1. Account → Security → **Allowed Domains**: add your live domain(s) (and `localhost` only while testing). Needs a paid plan.
2. Template 1 uses a fixed recipient, so nobody can redirect applications elsewhere.
3. Optional reCAPTCHA: create a **reCAPTCHA v2 – Invisible** key at google.com/recaptcha, put the *secret key* in
   Account → Security → reCAPTCHA, and put the *site key* in `VITE_RECAPTCHA_SITE_KEY`.
   (The site key is public; the secret stays only in EmailJS.)

## 6. Logo in emails
Templates reference `https://aiyyaarglobalsolutions.in/assets/logos/ags-logo.png`. Make sure that URL loads
on your live site (change the domain in the two HTML files if your logo lives elsewhere).
