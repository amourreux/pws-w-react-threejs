import { lazy } from 'react';
import ParticleField from './components/ParticleField';
import About from './components/About';
import Experience from './components/Experience';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import SocialSection from './components/Social';
import Works from './components/Works';
import ViewportScene from './components/canvas/ViewportScene';

const DigitalOrange = lazy(() => import('./components/canvas/DigitalOrange'));

const App = () => {
  return (
    <div className='relative z-0 bg-primary'>
      <ParticleField />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Works />
        <Experience />
        <SocialSection />
      </main>
      <footer className="mx-auto max-w-lg">
        <ViewportScene>
          <DigitalOrange />
        </ViewportScene>
        <p className="px-4 py-6 text-center text-sm text-secondary" suppressHydrationWarning>
          © {new Date().getFullYear()} Emre Portakal. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default App;
