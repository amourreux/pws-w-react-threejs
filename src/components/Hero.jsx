import { lazy } from 'react';
import { currentRole } from '../constants';
import ViewportScene from './canvas/ViewportScene';
import './Hero.css';

const Spritz = lazy(() => import('./canvas/Spritz'));

export default function Hero() {
  return (
    <section className="orange-hero">
      <div className="orange-layout">
        <div className="orange-copy">
          <p className="orange-role">{currentRole}</p>
          <h1>Hi, I’m <span>Emre</span>.</h1>
          <p className="orange-summary">
            I build web apps, mobile apps and games.<br />
            As an artist, I draw, paint and sculpt.
          </p>
          <a href="#about">About me <span aria-hidden="true">↓</span></a>
        </div>
        <ViewportScene>
          <Spritz />
        </ViewportScene>
      </div>
    </section>
  );
}
