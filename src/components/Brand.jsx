import React from 'react';
import { BRAND } from '../utils.js';

/** Renders text with the brand word coloured: "AI" gold, "yyaa" silver, "R" gold. */
export default function Brand({ text }) {
  const parts = String(text).split(BRAND);
  return parts.map((part, i) => (
    <React.Fragment key={i}>
      {part}
      {i < parts.length - 1 && (
        <span className="bn">
          <span className="bn-g">AI</span>
          <span className="bn-s">yyaa</span>
          <span className="bn-g">R</span>
        </span>
      )}
    </React.Fragment>
  ));
}
