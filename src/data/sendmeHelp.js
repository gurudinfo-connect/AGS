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
