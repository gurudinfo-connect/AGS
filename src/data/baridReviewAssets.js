import manual from '../assets/barid-review/Barid-IN_User_Administrator_Manual.docx?url';
const files = import.meta.glob('../assets/barid-review/*.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' });
export const reviewManual = manual;
export const reviewImages = Object.fromEntries(Object.entries(files).map(([path,url])=>[path.split('/').pop(),url]));
