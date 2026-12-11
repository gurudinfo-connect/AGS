import React from 'react';
import Hero from '../sections/Hero.jsx';
import Intro from '../sections/Intro.jsx';
import Glance from '../sections/StatStrip.jsx';
import HomeShowcase from '../sections/HomeShowcase.jsx';
import Divisions from '../sections/Divisions.jsx';
import Why from '../sections/Why.jsx';
import IndustriesStrip from '../sections/IndustriesStrip.jsx';
import Cta from '../sections/Cta.jsx';

export default function Home() {
  return (<><Hero /><Intro /><Glance /><HomeShowcase /><Divisions /><Why /><IndustriesStrip /><Cta /></>);
}
