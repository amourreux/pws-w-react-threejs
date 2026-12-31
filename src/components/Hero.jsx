import { lazy } from 'react';
import ViewportScene from './canvas/ViewportScene';
import './Hero.css';

const Spritz = lazy(() => import('./canvas/Spritz'));

export default function Hero() {
  return (
    <section className="orange-hero">
      <div className="orange-layout">
        <div className="orange-copy">
          <p className="orange-role">Staff Software Engineer</p>
          <h1>Hi, I’m <span>Emre</span>.</h1>
          <p className="orange-summary">I build web applications, mobile apps<br /> and games.</p>
          <a href="#about">About me <span aria-hidden="true">↓</span></a>
        </div>
        <ViewportScene>
          <Spritz />
        </ViewportScene>
      </div>
    </section>
  );
}
