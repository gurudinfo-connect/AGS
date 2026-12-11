import React from 'react';
import { useState } from 'react';

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
export const isPhone = (v) => /^[+\d][\d\s().-]{6,}$/.test(v);

/** Opens the visitor's e-mail app with a ready-written message (no server needed). */
export function openMail(to, subject, body) {
  const addr = Array.isArray(to) ? to.join(',') : to;
  window.location.href = `mailto:${addr}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Minimal controlled-form state: values, per-field errors, status banner. */
export function useForm(initial) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // { type, message }
  const set = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => (e[name] ? { ...e, [name]: undefined } : e));
  };
  const bind = (name) => ({
    name,
    value: values[name] ?? '',
    onChange: (e) => set(name, e.target.value),
  });
  return { values, setValues, set, bind, errors, setErrors, status, setStatus };
}

export function Field({ id, label, required, error, full, children }) {
  return (
    <div className={'field' + (full ? ' field-full' : '') + (error ? ' invalid' : '')}>
      <label htmlFor={id}>{label}{required && <> <span className="req">*</span></>}</label>
      {children}
      {error && <span className="field-error" role="alert">{error}</span>}
    </div>
  );
}

export function StatusBox({ status }) {
  return (
    <div className="form-status" role="status" aria-live="polite" hidden={!status}>
      {status && <div className={'alert alert-' + status.type}>{status.message}</div>}
    </div>
  );
}
