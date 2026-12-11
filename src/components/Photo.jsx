import React from 'react';
import { asset } from '../utils.js';

export default function Photo({ name, alt, w = 1400, h = 933 }) {
  return <img src={asset(`images/gallery/${name}.webp`)} alt={alt} width={w} height={h} loading="lazy" decoding="async" />;
}
