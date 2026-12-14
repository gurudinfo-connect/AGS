const BASE = import.meta.env.BASE_URL;

/** URL of a file inside public/assets (handles spaces in file names). */
export const asset = (path) =>
  BASE + 'assets/' + path.split('/').map(encodeURIComponent).join('/');

export const telHref = (phone) => 'tel:' + phone.replace(/[^+\d]/g, '');

/** Splits a text on the brand word so "AI" and "R" can be coloured gold. */
export const BRAND = 'AIyyaaR';

/** Plain text with blank-line separated paragraphs -> array of strings. */
export const paragraphs = (text) =>
  String(text || '').split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);

export const serviceTitleList = (services) => services.map((s) => s.title);

/** Malformed percent-encoded URL components must not crash the application. */
export const safeDecode = (value) => {
  try { return decodeURIComponent(value); } catch { return ''; }
};
