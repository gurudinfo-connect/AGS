export const helpPreviewEnabled = import.meta.env.DEV || import.meta.env.MODE === 'help-preview';
export const helpRoot = '/services/sendme-help';
export const groups = [
  { name: 'Get Started & Account', icon: 'fa-flag', ids: ['01','02','08'] },
  { name: 'Messaging & Safety', icon: 'fa-message', ids: ['14','16','17'] },
  { name: 'Privacy, Safety & Security', icon: 'fa-lock', ids: ['03','04','06','15'] },
  { name: 'Payments & Subscriptions', icon: 'fa-credit-card', ids: ['07'] },
  { name: 'Stories, Status & Channels', icon: 'fa-bullhorn', ids: ['11','12','13','18','19'] },
  { name: 'Avatars & Camera Effects', icon: 'fa-camera', ids: ['09','10'] },
  { name: 'Intellectual Property & Stickers', icon: 'fa-note-sticky', ids: ['05','21','22','23'] },
  { name: 'Third-Party Integrations & Assistants', icon: 'fa-robot', ids: ['20'] },
];
// Editorial FAQs derived from the uploaded working drafts, not claims about live features.
export const faqs = [
  { q: 'What is SENDME?', a: 'The draft Terms describe SENDME as a communications service that may include messaging, voice and video calls, stories, groups and channels. Availability depends on the device, location and account status. The final feature list has not been confirmed.', ids: ['02'] },
  { q: 'Can I use SENDME for emergency calls?', a: 'The draft Terms state that SENDME does not provide emergency calling. Use the appropriate local emergency service instead.', ids: ['02'] },
  { q: 'Is my private messaging end-to-end encrypted?', a: 'The draft Privacy Policy explicitly leaves encryption, server access, storage, backups and retention unverified. It does not establish that end-to-end encryption is implemented.', ids: ['03'] },
  { q: 'What personal data might SENDME process?', a: 'The draft lists potential categories such as account and profile details, messages, attachments, device information and diagnostics. Actual data categories, vendors and retention periods still require confirmation.', ids: ['03','04'] },
  { q: 'How do I exercise my privacy rights or delete my data?', a: 'The draft calls for applicable access, correction, erasure, grievance and other privacy controls. A verified contact address, retention schedule and specific procedures are still to be confirmed.', ids: ['03'] },
  { q: 'Why might I receive an SMS verification message?', a: 'If SMS verification is enabled, authentication messages may be sent for login or security events. Carrier charges may apply. SMS is not inherently end-to-end encrypted; do not send passwords or sensitive message content by SMS.', ids: ['16','17'] },
  { q: 'What types of messages are prohibited?', a: 'The draft messaging rules prohibit unsolicited bulk messages, spam, phishing, impersonation, malware, harassment, threats, exploitation and unlawful content. Respect consent, blocks and opt-outs.', ids: ['14'] },
  { q: 'How do payments, subscriptions and refunds work?', a: 'The draft makes paid features conditional on launch. Prices, renewal, cancellation and refunds must be disclosed before purchase. Store purchases follow applicable store rules, and statutory consumer rights prevail.', ids: ['07'] },
  { q: 'Are stories and channels private?', a: 'The drafts distinguish public channels from private messaging. Audience controls, visibility, recommendation processing and retention must be verified; deleting or expiring a post does not prevent others from having captured it.', ids: ['12','18','19'] },
  { q: 'Can I share copyrighted content or create stickers?', a: 'The draft requires ownership or permission to share content, including sticker artwork, likenesses and trademarks. Infringing or unsafe sticker content may be removed under the proposed rules.', ids: ['05','21','22'] },
  { q: 'How are avatars and camera effects handled?', a: 'These features are conditional. The drafts require disclosure of camera permissions, processing location, retention and any biometric processing before launch.', ids: ['09','10','23'] },
  { q: 'Can I link third-party accounts or use automated assistants?', a: 'The drafts require launched and disclosed integrations, user authorization, limited permissions and revocation. SENDME does not claim affiliation with Meta Accounts Center.', ids: ['08','20'] },
  { q: 'How will I know when the policies change?', a: 'The draft calls for a dated summary of material changes, notices where required and updated effective dates. The actual notification channels are not yet confirmed.', ids: ['01'] },
  { q: 'How can I control tracking or cookies?', a: 'The draft calls for verified provider disclosures and choices for non-essential tracking where required. The actual cookie settings URL and technologies still need confirmation.', ids: ['06'] },
  { q: 'Can my account or content be restricted?', a: 'The draft Terms allow proportionate moderation, restriction or suspension for lawful safety, policy or legal reasons, with notice and appeal where appropriate. Final processes still need confirmation.', ids: ['02','13','15'] },
];
