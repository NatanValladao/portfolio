import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './styles/app.css';

const container = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

if (container.hasChildNodes() && !container.innerHTML.includes('<!--app-html-->')) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
