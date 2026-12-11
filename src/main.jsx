import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/fonts.css';
import './styles/style.css';
import './styles/animations.css';
import './styles/responsive.css';

// Mark the page as animation-ready unless the visitor prefers reduced motion.
if (!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
  document.documentElement.classList.add('anim-ready');
} else {
  document.documentElement.classList.add('reduced-motion');
}

createRoot(document.getElementById('root')).render(<App />);
