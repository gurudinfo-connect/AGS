import React from 'react';
import { Link } from '../router.jsx';

export default function Breadcrumb({ trail }) {
  return (
    <ul className="breadcrumb">
      <li><Link to="/">Home</Link></li>
      {trail.map(([label, to]) => <li key={label}>{to ? <Link to={to}>{label}</Link> : label}</li>)}
    </ul>
  );
}
