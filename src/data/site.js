// Site-wide settings (previously the `website_settings` table and config.php).
// Edit this file to change wording, contact details and links.
const site = {
  "aboutHeading": "One Vision. Three Powerful Business Divisions.",
  "aboutText": "AIyyaaR Global Solutions is built around a simple vision: connecting businesses with the right technology and the right talent. Through our specialized IT and HR divisions, we aim to deliver reliable, scalable and business-focused solutions that help organizations navigate modern challenges.",
  "aboutCards": [
    {
      "title": "Innovation",
      "text": "We embrace emerging technologies and modern business practices to create meaningful solutions."
    },
    {
      "title": "People",
      "text": "We believe talented people and strong teams are the foundation of every successful organization."
    },
    {
      "title": "Growth",
      "text": "We focus on long-term business relationships, continuous improvement and sustainable growth."
    }
  ],
  "contactHeading": "Let's Build Something Great Together.",
  "contactText": "Whether you're looking for innovative IT solutions, skilled professionals or a strategic business partner, AGS is ready to connect.",
  "footerDescription": "AGS – AIyyaaR Global Solutions connects technology and people through two specialised divisions: AIyyaaR Tech Solutions (IT) and AIyyaaR HR Solutions (recruitment and workforce).",
  "ats": {
    "email": "gurussad@aiyyaartechsol.com",
    "phone": "+91-83-108-69969",
    "url": "https://aiyyaartechsolutions.in/"
  },
  "ahs": {
    "email": "support@aiyyaarhrsolutions.in",
    "emailSecondary": "hradmin@aiyyaarhrsolutions.in",
    "phone": "+91-94-4874-7653",
    "url": "https://www.aiyyaarhrsolutions.in/"
  }
};

export const SITE_NAME = 'AGS – AIyyaaR Global Solutions';

// Social links shown in the footer. Empty by default; add { platform, url, icon } to show them.
// Example: { platform: 'LinkedIn', url: 'https://www.linkedin.com/company/…', icon: 'fa-brands fa-linkedin-in' }
export const socialLinks = [];

// Open job vacancies (previously managed in the admin panel).
// Fields: id, department ('ATS' | 'AHS'), title, location, employmentType, experience,
//         closingDate ('YYYY-MM-DD' or ''), skills (comma separated), description.
export const vacancies = [];

export default site;
