import DigitalOrange from './components/canvas/DigitalOrange';
import { BrowserRouter } from 'react-router-dom';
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
        <div className='bg-primary'>
          <Navbar />
          <Hero />
        </div>
        <About />
        <Experience />
        <Works />
        <SocialSection />
        <footer className="mx-auto max-w-lg">
          <DigitalOrange />
        </footer>
      </div>
    </BrowserRouter>
  );
};

export default App;
