import ParticleField from './components/ParticleField';
import DigitalOrange from './components/canvas/DigitalOrange';
import { BrowserRouter } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import {
  About,
  Experience,
  Hero,
  Navbar,
  Works,
  SocialSection,
} from './components';

const App = () => {
  return (
    <BrowserRouter>
      <div className='relative z-0 bg-primary'>
        <ParticleField />
        <Navbar />
        <Hero />
        <About />
        <Works />
        <Experience />
        <SocialSection />
        <footer className="mx-auto max-w-lg">
          <DigitalOrange />
          <p className="px-4 py-6 text-center text-sm text-secondary">
            © {new Date().getFullYear()} Emre Portakal. All rights reserved.
          </p>
        </footer>
      </div>
      <Analytics />
    </BrowserRouter>
  );
};

export default App;
