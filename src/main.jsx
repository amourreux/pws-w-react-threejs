import { createRoot, hydrateRoot } from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import App from './App';
import './index.css';

const container = document.getElementById('root');
const page = <><App /><Analytics /></>;

if (container.hasChildNodes()) {
  hydrateRoot(container, page);
} else {
  createRoot(container).render(page);
}
